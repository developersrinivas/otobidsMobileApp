// VehicleScreen.js

import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../components/Header'; // Assuming you have this component
import { useNavigation } from '@react-navigation/native';

// --- Sample Data ---
const vehicleData = [
  {id: '1', type: 'motorcycle', number: 'KA41N1000', status: 'Complete'},
  {id: '2', type: 'car', number: 'KA23N1090', status: 'Complete'},
  {id: '3', type: 'auto', number: 'KA23N1090', status: 'Complete'},
  {id: '4', type: 'tractor', number: 'KA23N1090', status: 'Inprogress'},
  {id: '5', type: 'excavator', number: 'KA23N1090', status: 'Pending'},
  {id: '6', type: 'truck', number: 'KA23N1090', status: 'Pending'},
  {id: '7', type: 'bus', number: 'KA23N1090', status: 'Pending'},
];

// --- Icon Mapping Function ---
const getVehicleIcon = (type) => {
  switch (type) {
    case 'motorcycle':
      return 'motorbike';
    case 'car':
      return 'car-side';
    case 'auto':
      return 'rickshaw';
    case 'tractor':
      return 'tractor';
    case 'excavator':
      return 'excavator';
    case 'truck':
      return 'truck';
    case 'bus':
      return 'bus';
    default:
      return 'car';
  }
};

const VehicleListScreen = () => {
    const navigation = useNavigation();
  
  // --- 1. DEFINE THE HANDLER FUNCTION HERE ---
  // It's now in the main component's scope and can be accessed anywhere inside it.
// VehicleListScreen.jsx

const handleVehiclePress = (vehicle) => {
  console.log('Pressed vehicle:', vehicle.number);
  // CORRECT: This name matches the one in the Stack.Navigator
  navigation.navigate('VechicleCheck', { vehicleId: vehicle.id }); 
};

  // --- Component to render the status badge or arrow ---
  const renderStatus = (item) => {
    if (item.status === 'Complete') {
      return (
        <View style={[styles.statusContainer, styles.complete]}>
          <Text style={styles.statusText}>Complete</Text>
        </View>
      );
    }
    if (item.status === 'Inprogress') {
      return (
        <View style={[styles.statusContainer, styles.inprogress]}>
          <Text style={styles.statusText}>Inprogress</Text>
        </View>
      );
    }
    // For 'Pending' status, we show the touchable arrow
    return (
      // --- 2. ADD ONPRESS TO THE CHEVRON ICON ---
      <TouchableOpacity onPress={() => handleVehiclePress(item)}>
        <Icon name="chevron-right" size={30} color="#555" />
      </TouchableOpacity>
    );
  };

  // --- Renders a single vehicle item in the list ---
  const renderItem = ({item}) => (
    <View style={styles.itemContainer}>
      {/* --- 3. FIX THE ONPRESS CALL FOR THE MAIN ROW --- */}
      <TouchableOpacity
        onPress={() => handleVehiclePress(item)}
        style={styles.leftSection}>
        <Icon name={getVehicleIcon(item.type)} size={30} color="#333" />
        <Text style={styles.vehicleNumber}>{item.number}</Text>
      </TouchableOpacity>
      {/* Pass the whole item to renderStatus */}
      {renderStatus(item)}
    </View>
  );

  return (
    <>
      <Header />
      <View style={styles.screen}>
        <FlatList
          data={vehicleData}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>
    </>
  );
};

// --- Stylesheet (No changes needed) ---
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 16,
    backgroundColor: '#F9F9F9',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1, // Added to make the touchable area larger
  },
  vehicleNumber: {
    marginLeft: 20,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  statusContainer: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  complete: {
    backgroundColor: '#2E8B57',
  },
  inprogress: {
    backgroundColor: '#FFA500',
  },
  statusText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  separator: {
    height: 1,
    width: '100%',
    backgroundColor: '#E0E0E0',
  },
});

export default VehicleListScreen;