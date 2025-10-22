import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import InputComponent from '../components/InputComponent';
import Header from '../components/Header';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../constants/Colors';

// --- Main AddCarScreen Component ---
const AddCarScreen = () => {
  const [bank, setBank] = useState('');
  const [carNumber, setCarNumber] = useState('KA23N1090');
  const [carMake, setCarMake] = useState('Toyota');
  const [carModel, setCarModel] = useState('Fortuner');
  const [transmission, setTransmission] = useState('Manual');
  const [fuelType, setFuelType] = useState('Diesel');
  const [kmDriven, setKmDriven] = useState('54,684');
  const [mfgYear, setMfgYear] = useState('2018');
  const navagation = useNavigation();

  const transmissionTypes = [
    { label: 'Manual', value: 'Manual' },
    { label: 'Automatic', value: 'Automatic' },
    { label: 'CVT', value: 'CVT' },
  ];

  const fuelTypes = [
    { label: 'Diesel', value: 'Diesel' },
    { label: 'Petrol', value: 'Petrol' },
    { label: 'Electric', value: 'Electric' },
    { label: 'CNG', value: 'CNG' },
  ];

  console.log

  const years = Array.from({ length: 25 }, (_, i) => {
    const year = new Date().getFullYear() - i;
    return { label: year.toString(), value: year.toString() };
  });

  const handleConfirm = () => {
    const carData = { bank, carNumber, carMake, carModel, transmission, fuelType, kmDriven, mfgYear };
    // Alert.alert('Car Data Submitted', JSON.stringify(carData, null, 2));
    navagation.navigate('InspectionScreen');
  };

  return (
    <View style={styles.safeArea}>
        <Header  showRightIcon={true} />
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
        <Text style={styles.title}>Add Car</Text>

        <InputComponent
          label="Select Bank / Financial Institution"
          type="search"
          placeholder="Bank Name"
          value={bank}
          onChangeText={setBank}
        />
        <InputComponent
          label="Enter Car Number"
          type="display"
          value={carNumber}
          onChangeText={setCarNumber}
          autoCapitalize="characters"
        />
        <InputComponent
          label="Car Make"
          type="search"
          value={carMake}
          onChangeText={setCarMake}
        />
        <InputComponent
          label="Car Model"
          type="search"
          value={carModel}
          onChangeText={setCarModel}
        />

        <View style={styles.row}>
          <View style={styles.column}>
            <InputComponent
              label="Transmission"
              type="dropdown"
              value={transmission}
              onChangeText={setTransmission}
              data={transmissionTypes}
              placeholder="Select..."
            />
          </View>
          <View style={styles.column}>
            <InputComponent
              label="Fuel Type"
              type="dropdown"
              value={fuelType}
              onChangeText={setFuelType}
              data={fuelTypes}
              placeholder="Select..."
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.column}>
            <InputComponent label="Km Driven" type="display" value={kmDriven}
              onChangeText={setKmDriven}
              search={false}
              placeholder="Enter Km Driven" />
          </View>
          <View style={styles.column}>
            <InputComponent
              label="Mfg Year"
              type="dropdown"
              value={mfgYear}
              onChangeText={setMfgYear}
              data={years}
              placeholder="Select..."
            />
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmButtonText}>CONFIRM CAR</Text>
          <Icon name="check-circle" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 12,
  },
  inputFocused: {
    borderColor: '#007BFF',
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    height: '100%',
  },
  displayWrapper: {
    height: 50,
    justifyContent: 'flex-end',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  displayText: {
    fontSize: 16,
    color: '#333',
    paddingBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: -4,
  },
  column: {
    flex: 1,
    marginHorizontal: 4,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    // padding: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  confirmButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 4,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
    letterSpacing: 0.5,
  },
  // Dropdown specific styles
  placeholderStyle: {
    fontSize: 16,
    color: '#999',
  },
  selectedTextStyle: {
    fontSize: 16,
    color: '#333',
  },
  itemTextStyle: {
    fontSize: 16,
    color: '#333',
  },
  dropdownIconWrapper: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AddCarScreen;

