import React, { useState, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Platform,
  Image,
  Animated,
  Dimensions,
  Text,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomAlert from './CustomeAlert';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppContext } from '../context/AppContext';

const { width, height } = Dimensions.get('window');

// --- DYNAMIC MENU DATA ---
const menuSections = [
  {
    data: [
      { key: 'home', title: 'Home', type: 'navigate' },
      { key: 'address', title: 'Address', value: 'Hyderabad' },
      { key: 'language', title: 'Audio Language', value: 'English' },
      { key: 'services', title: 'Services Assigned', badge: 2 },
      { key: 'notifications', title: 'Notifications', type: 'navigate' },
    ],
  },
  {
    title: 'Wisedrive Terms and Policies',
    data: [
      { key: 'terms', title: 'Terms & Conditions', type: 'navigate' },
      { key: 'privacy', title: 'Privacy Policy', type: 'navigate' },
      { key: 'payment', title: 'Payment Terms', type: 'navigate' },
      { key: 'contact', title: 'Contact us', icon: 'phone' },
    ],
  },
  {
    data: [{ key: 'logout', title: 'Logout', icon: 'power-standby' }],
  },
];

const Header = ({
  onRightIconPress,
  showRightIcon = false,
  rightIconType = 'add',
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-width)).current;
  const [isAlertVisible, setAlertVisible] = useState(false);
  const { logout } = useAppContext();

  const toggleMenu = () => {
    const toValue = isMenuOpen ? -width : 0;
    Animated.timing(slideAnim, {
      toValue,
      duration: 300,
      useNativeDriver: true,
    }).start();
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogoutConfirm = async () => {
    console.log('User successfully logged out!');
    setAlertVisible(false);
    logout();

    
  };

  // Helper function to render the right side of a menu item
  const renderItemAccessory = item => {
    const iconColor = '#000000'; // ఐకాన్ రంగు నలుపుకి మార్చాము

    if (item.type === 'navigate') {
      return <Icon name="chevron-right" size={24} color={iconColor} />;
    }
    if (item.value) {
      return <Text style={styles.menuValue}>{item.value}</Text>;
    }
    if (item.badge && item.badge > 0) { // 0 అయితే badge చూపించవద్దు
        return (
            <View style={styles.badgeContainer}>
              <Text style={styles.badgeText}>{item.badge}</Text>
            </View>
        );
    }
    if (item.icon) {
      return <Icon name={item.icon} size={22} color={iconColor} />;
    }
    return null;
  };

  return (
    <>
      <View style={styles.safeArea}>
        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={toggleMenu} style={styles.iconWrapper}>
            <Icon name="menu" size={30} color="#000000" />
          </TouchableOpacity>
          <View style={styles.logoContainer}>
            <Image
              source={require('../assets/otobids_logo.png')}
              style={{ width: 120, height: 40, resizeMode: 'contain' }}
            />
          </View>
          <View style={styles.iconWrapper}>
            {showRightIcon && (
              <TouchableOpacity onPress={onRightIconPress}>
                {rightIconType === 'add' ? (
                  <View style={styles.addIconBorder}>
                    <Icon name="plus" size={28} color="#000000" />
                  </View>
                ) : (
                  <Icon name="calendar-month" size={30} color="#000000" />
                )}
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>

      {isMenuOpen && (
        <TouchableOpacity
          activeOpacity={1}
          onPress={toggleMenu}
          style={styles.overlay}
        />
      )}

      <Animated.View
        style={[styles.sideMenu, { transform: [{ translateX: slideAnim }] }]}
      >
        <View style={{ flex: 1 }}>
          <View style={styles.sideMenuContent}>
            <View style={styles.profileSection}>
              <Image
                source={require('../assets/otobids_logo.png')}
                style={styles.profilePic}
              />
              <Text style={styles.profileName}>
                srinivastest / srinivastest
              </Text>
              <Text style={styles.profilePhone}>917207364266</Text>
            </View>

            {menuSections.map((section, index) => (
              <View key={index}>
                {index > 0 && <View style={styles.separator} />}
                {section.title && (
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                )}
                {section.data.map(item => (
                  <TouchableOpacity
                    key={item.key}
                    style={styles.menuItem}
                    onPress={() => {
                      if (item.key === 'logout') {
                        setAlertVisible(true);
                      } else {
                        console.log(`${item.title} pressed`);
                      }
                    }}
                  >
                    <Text style={styles.menuText}>{item.title}</Text>
                    {renderItemAccessory(item)}
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>
        </View>
      </Animated.View>
      <CustomAlert
        visible={isAlertVisible}
        title="Confirm Logout"
        message="Are you sure you want to logout?"
        onConfirm={handleLogoutConfirm}
        onCancel={() => setAlertVisible(false)}
        confirmText="Logout"
        cancelText="Cancel"
        alertType="warning"
      />
    </>
  );
};

// --- కొత్త స్టైల్స్ ఇక్కడ చేర్చబడ్డాయి ---
const styles = StyleSheet.create({
  safeArea: { backgroundColor: '#F37F21' },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: Platform.OS === 'ios' ? 50 : 60,
    paddingHorizontal: 15,
    backgroundColor: '#F37F21',
    zIndex: 10,
  },
  iconWrapper: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: { flex: 1, alignItems: 'center' },
  addIconBorder: {
    borderWidth: 1.5,
    borderColor: '#000000',
    borderRadius: 8,
    padding: 2,
  },
  sideMenu: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width * 0.8,
    height: height,
    backgroundColor: '#F37F21',
    zIndex: 20,
    elevation: 10,
  },
  sideMenuContent: { flex: 1, paddingVertical: 20 },
  profileSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  profilePic: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 10,
  },
  profileName: {
    fontSize: 16,
    color: '#000000', // నలుపు
    fontWeight: '600',
  },
  profilePhone: {
    fontSize: 14,
    color: '#555555', // ముదురు బూడిద రంగు
    marginTop: 4,
  },
  separator: {
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)', // ముదురు సెపరేటర్
    marginHorizontal: 15,
    marginVertical: 10,
  },
  sectionTitle: {
    color: '#555555', // ముదురు బూడిద రంగు
    fontSize: 14,
    marginLeft: 15,
    marginBottom: 10,
    marginTop: 5,
    textTransform: 'uppercase',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 15,
  },
  menuText: {
    fontSize: 16,
    color: '#000000', // నలుపు
  },
  menuValue: {
    fontSize: 16,
    color: '#555555', // ముదురు బూడిద రంగు
  },
  badgeContainer: {
    backgroundColor: '#F37F21', // ఆరెంజ్ బ్యాడ్జ్
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF', // తెలుపు టెక్స్ట్
    fontWeight: 'bold',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 15,
  },
});

export default Header;