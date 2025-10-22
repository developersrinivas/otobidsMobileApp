import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useHeaderHeight } from '@react-navigation/elements';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppContext } from '../context/AppContext';
import { colors } from '../constants/Colors';

// --- Placeholder for API services and translation ---
// You should import these from your actual service/config files

// --- Constants ---
const OTP_RESEND_SECONDS = 60;
// Updated to include country code number for API calls
const indiaCountry = {
  flag: 'https://flagcdn.com/w320/in.png',
  num: '91',
};

const LoginScreen = () => {
  /* -------------------- state -------------------- */
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpTransition] = useState(new Animated.Value(0));
  const [isOtpComplete, setIsOtpComplete] = useState(false);
  const [timer, setTimer] = useState(OTP_RESEND_SECONDS);
  // State for the selected country, initialized with India
  const [selectedCountry, setSelectedCountry] = useState(indiaCountry);
  
  // Destructuring all required functions from context
  const { 
    // login, 
    // fetchUserData, 
    // getBanksData,
    // getAllManufacturers,
    // getAllProvinces,
    // getAllVehicleTypes,
    confirmOtp,
    requestOtp
  } = useAppContext();

  /* -------------------- refs -------------------- */
  const otpInputs = useRef([]);
  const mobileInputRef = useRef(null);

  /* -------------------- nav -------------------- */
  const navigation = useNavigation();
  const headerHeight = useHeaderHeight();

  /* -------------------- effects -------------------- */

  // Effect for screen transitions and input focus
  useEffect(() => {
    if (showOtpScreen) {
      Animated.timing(otpTransition, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        // Focus the first OTP input after the animation completes
        otpInputs.current[0]?.focus();
      });
    } else {
      otpTransition.setValue(0);
      setTimeout(() => mobileInputRef.current?.focus(), 100);
    }
  }, [showOtpScreen, otpTransition]);

  // Effect for auto-submitting OTP when it's complete
  useEffect(() => {
    const otpValue = otp.join('');
    const isComplete = otpValue.length === 6;
    setIsOtpComplete(isComplete);

    if (isComplete) {
      const timerId = setTimeout(() => {
        handleConfirmOtp();
      }, 500);
      return () => clearTimeout(timerId);
    }
  }, [otp, handleConfirmOtp]);

  // Effect for the OTP resend timer
  useEffect(() => {
    let interval;
    if (showOtpScreen && timer > 0) {
      interval = setInterval(() => {
        setTimer(prevTimer => prevTimer - 1);
      }, 1000);
    } else if (timer === 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [showOtpScreen, timer]);


  /* -------------------- ASYNC handlers -------------------- */
  
  // NEW: Integrated async handleSendOtp function
  const handleSendOtp = async () => {
    setErrorMessage(""); // Clear previous error messages
    const fullMobileNumber = `91${mobileNumber}`;
    console.log("Full mobile number for OTP:", fullMobileNumber);
    

    if (mobileNumber.length >= 8) { // Basic validation
      setLoading(true);
      try {
        const res = await requestOtp(fullMobileNumber);
        const isValid = res?.OTP !== undefined && res?.OTP !== null;

        if (isValid) {
          setShowOtpScreen(true);
          // Focus is now handled by useEffect after animation
        } else {
          setErrorMessage(
            res?.message || t("failedToSendOtp")
          );
          setShowOtpScreen(false);
        }
      } catch (error) {
        console.error("Error sending OTP:", error);
        setErrorMessage(t("failedToSendOtp"));
        setShowOtpScreen(false);
      } finally {
        setLoading(false);
      }
    } else {
      setErrorMessage(
        t("validMobileNumberRequired")
      );
    }
  };
  
  // NEW: Integrated async handleConfirmOtp function
  const handleConfirmOtp = useCallback(async () => {
    const fullMobileNumber = `91${mobileNumber}`;
    console.log("Full mobile number for OTP:", fullMobileNumber);
    setErrorMessage("");
    const otpValue = otp.join("");

    if (otpValue.length === 6) {
      setLoading(true);
      try {
        const res = await confirmOtp(fullMobileNumber, otpValue);

        if (res.success) {
          if (res.token) {
            await AsyncStorage.setItem("user", res.token);
            // Assuming context handles setting the user object after fetching
            // await fetchUserData(); 
            // await Promise.all([
            //   getBanksData(),
            //   getAllManufacturers(),
            //   getAllProvinces(),
            //   getAllVehicleTypes(),
            // ]);
            // await AsyncStorage.setItem("loginDate", new Date().toISOString());

            // Using the login function from context to set user state
            // login({ mobile: fullMobileNumber, token: res.token });
            // navigation.replace("MainApp");
          } else {
            console.warn("No token received from confirmOtp response.");
            setErrorMessage(t("invalidOtp"));
            setOtp(["", "", "", "", "", ""]);
            setIsOtpComplete(false);
            setTimeout(() => otpInputs.current[0]?.focus(), 10);
          }
        } else {
          setErrorMessage(res.message || t("invalidOtp"));
          setOtp(["", "", "", "", "", ""]);
          setIsOtpComplete(false);
          setTimeout(() => otpInputs.current[0]?.focus(), 100);
        }
      } catch (error) {
        console.error("Error confirming OTP or storing token:", error);
        setErrorMessage(
          t("unexpectedErrorOtpConfirmation")
        );
        setOtp(["", "", "", "", "", ""]);
        setIsOtpComplete(false);
        setTimeout(() => otpInputs.current[0]?.focus(), 100);
      } finally {
        setLoading(false);
      }
    } else {
      setErrorMessage(t("enter6DigitOtp"));
    }
  }, [mobileNumber, otp,]);


  const handleResendOtp = () => {
    if (timer > 0) return;
    setTimer(OTP_RESEND_SECONDS);
    handleSendOtp(); // Resend OTP using the same logic
  };

  const handleChangeNumber = () => {
    setShowOtpScreen(false);
    setOtp(['', '', '', '', '', '']);
    setErrorMessage('');
    setIsOtpComplete(false);
    setTimer(OTP_RESEND_SECONDS);
  };
  
  // Function to handle changes in OTP inputs
  const handleOtpChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Move to next input if a digit is entered
    if (text && index < 5) {
      otpInputs.current[index + 1].focus();
    }
  };

  // Function to handle backspace in OTP inputs
  const handleOtpKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputs.current[index - 1].focus();
    }
  };

  const iosKeyboardVerticalOffset = Platform.OS === 'ios' ? headerHeight : 0;

  /* -------------------- render -------------------- */
  return (
    <View style={styles.screen}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={iosKeyboardVerticalOffset}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContentContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Image
              source={require('../assets/otobids_logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <View style={styles.mainContent}>
            {!showOtpScreen ? (
              /* -------------------- MOBILE INPUT SCREEN -------------------- */
              <>
                <View style={styles.topContent}>
                  <View style={styles.cellIconWrapper}>
                    <Icon name="cellphone" size={28} color="white" />
                  </View>
                  <Text style={styles.title}>
                    Enter the Mobile Number to Login
                  </Text>
                  <Text style={styles.subtitle}>
                    For Queries related to access and login please contact +91
                    84249 67011
                  </Text>
                </View>

                <View style={styles.bottomContent}>
                  <View style={styles.inputContainer}>
                    <Image
                      source={{ uri: selectedCountry.flag }}
                      style={styles.flag}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Enter Mobile Number"
                      placeholderTextColor={colors.primary}
                      keyboardType="phone-pad"
                      value={mobileNumber}
                      onChangeText={setMobileNumber}
                      ref={mobileInputRef}
                      maxLength={10}
                      returnKeyType="done"
                      onSubmitEditing={handleSendOtp}
                      editable={!loading}
                    />
                  </View>

                  {errorMessage ? (
                    <Text style={styles.errorText}>{errorMessage}</Text>
                  ) : null}

                  <TouchableOpacity
                    style={styles.button}
                    onPress={handleSendOtp}
                    disabled={loading}
                  >
                    {loading ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <Text style={styles.buttonText}>SEND OTP</Text>
                    )}
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              /* -------------------- OTP VERIFICATION SCREEN -------------------- */
              <Animated.View
                style={{
                  width: '100%',
                  opacity: otpTransition,
                }}
              >
                <>
                  <View style={styles.topContent}>
                    <View style={styles.iconWrapper}>
                      <Icon name="check-decagram" size={40} color={colors.primary} />
                    </View>
                    <Text style={styles.title}>
                      We've sent Verification Code to your mobile number
                    </Text>
                    <View style={styles.phoneDisplayContainer}>
                      <Image
                        source={{ uri: selectedCountry.flag }}
                        style={styles.flag}
                      />
                      <Text
                        style={styles.mobileNumberText}
                      >{`${selectedCountry.num} xxxxx xxx${mobileNumber.slice(-2)}`}</Text>
                    </View>
                  </View>

                  <View style={[styles.bottomContent, { marginTop: 60 }]}>
                    <View style={styles.otpContainer}>
                      {otp.map((digit, index) => (
                        <TextInput
                          key={index}
                          style={styles.otpInput}
                          value={digit}
                          onChangeText={(text) => handleOtpChange(text, index)}
                          onKeyPress={(e) => handleOtpKeyPress(e, index)}
                          ref={ref => (otpInputs.current[index] = ref)}
                          keyboardType="number-pad"
                          maxLength={1}
                          textAlign="center"
                        />
                      ))}
                    </View>

                    {errorMessage ? (
                      <Text style={styles.errorText}>{errorMessage}</Text>
                    ) : null}

                    <TouchableOpacity
                      style={styles.button}
                      onPress={handleConfirmOtp}
                      disabled={loading || !isOtpComplete}
                    >
                      {loading ? (
                        <ActivityIndicator color="#fff" />
                      ) : (
                        <Text style={styles.buttonText}>CONFIRM</Text>
                      )}
                    </TouchableOpacity>

                    <View style={styles.resendContainer}>
                      {timer > 0 ? (
                        <Text style={styles.resendText}>
                          Resend OTP in 0:{String(timer).padStart(2, '0')}
                        </Text>
                      ) : (
                        <TouchableOpacity
                          onPress={handleResendOtp}
                          disabled={loading}
                        >
                          <Text style={styles.resendLink}>Resend OTP</Text>
                        </TouchableOpacity>
                      )}
                    </View>

                    <TouchableOpacity
                      onPress={handleChangeNumber}
                      disabled={loading}
                    >
                      <Text style={styles.changeNumberLink}>
                        Change Phone Number
                      </Text>
                    </TouchableOpacity>
                  </View>
                </>
              </Animated.View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© Wisedrive Technologies Pvt Ltd</Text>
      </View>
    </View>
  );
};

export default LoginScreen;

/* -------------------- styles -------------------- */
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#ffffff' },
  keyboardAvoidingView: { flex: 1 },
  scrollContentContainer: { flexGrow: 1 },
  header: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 20,
    right: 24,
    zIndex: 10,
  },
  logo: { width: 120, height: 80 },
  mainContent: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 80,
    paddingHorizontal: 32,
    paddingBottom: 20,
  },
  topContent: {
    alignItems: 'flex-start',
    width: '100%',
    marginTop: 30,
  },
  bottomContent: {
    alignItems: 'center',
    width: '100%',
    marginTop: 100,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 30,
  },
  cellIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#172b4d',
    marginBottom: 12,
  },
  subtitle: { fontSize: 14, color: '#6b778c', lineHeight: 20 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: 4,
    width: '100%',
    paddingHorizontal: 15,
    height: 55,
    backgroundColor: '#fff',
  },
  flag: { width: 24, height: 16, marginRight: 10 },
  input: { flex: 1, fontSize: 16, color: colors.primary },
  phoneDisplayContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  mobileNumberText: { fontSize: 16, color: colors.primary, fontWeight: '500' },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    gap: 10,
  },
  otpInput: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    width: 40,
    height: 50,
    borderBottomWidth: 2,
    borderBottomColor: '#c1c7d0',
    color: '#172b4d',
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    width: '70%',
    marginTop: 30,
    height: 48,
  },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: 'bold' },
  resendContainer: {
    height: 20,
    marginVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resendText: { fontSize: 14, color: '#6b778c' },
  resendLink: { fontSize: 14, color: '#0052cc', fontWeight: 'bold' },
  changeNumberLink: {
    color: colors.primary,
    fontSize: 14,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
    paddingBottom: 2,
  },
  errorText: {
    color: '#de350b',
    marginTop: 15,
    textAlign: 'center',
    width: '100%',
    fontSize: 14,
  },
  footer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#dfe1e6',
  },
  footerText: { fontSize: 14, color: '#6b778c' },
});