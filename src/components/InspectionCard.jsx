import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

// --- Reusable Inspection Card Component ---
const InspectionCard = ({ inspection }) => {
  const [isAccepted, setIsAccepted] = useState(false);
  // Corrected the typo from 'navigatation' to 'navigation'
  const navigation = useNavigation();

  const handleAcceptSchedule = () => {
    setIsAccepted(true);
    console.log('Schedule accepted for inspection at:', inspection.location);
  };

  return (
    <View style={styles.card}>
      {/* Top Section: Date, Time, and Status Badge */}
      <View style={styles.topSection}>
        <Text style={styles.dateTimeText}>
          {inspection.date} <Text style={styles.timeText}>{inspection.time}</Text>
        </Text>
        <View
          style={[
            styles.statusBadge,
            isAccepted ? styles.acceptedBadge : styles.assignedBadge,
          ]}
        >
          <Text style={styles.statusText}>
            {isAccepted ? 'Accepted' : 'Assigned'}
          </Text>
        </View>
      </View>

      <View style={styles.separator} />

      {/* Middle Section: Location and Vehicle Count */}
      <View style={styles.middleSection}>
        <Icon name="map-marker-outline" size={30} color="#2A65D9" />
        <View style={styles.locationDetails}>
          <Text style={styles.locationText}>{inspection.location}</Text>
          <Text style={styles.vehicleText}>
            Total Vehicles{' '}
            <Text style={styles.vehicleCount}>{inspection.vehicleCount}</Text>
          </Text>
        </View>
      </View>

      {/* Bottom Section: Action Buttons (conditionally rendered) */}
      {!isAccepted ? (
        // "Assigned" State Button
        <TouchableOpacity
          style={styles.acceptButton}
          onPress={handleAcceptSchedule}
        >
          <Text style={styles.buttonText}>Accept Schedule</Text>
        </TouchableOpacity>
      ) : (
        // "Accepted" State Buttons
        <View style={styles.acceptedActionsContainer}>
          <View style={styles.rowButtons}>
            <TouchableOpacity style={styles.getDirectionsButton}>
              <Text style={styles.buttonText}>Get Directions</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.startScheduleButton}>
              <Text style={styles.buttonText}>Start Schedule</Text>
            </TouchableOpacity>
          </View>
          
          {/* --- THIS IS THE FIX --- */}
          {/* Wrapped the navigation call in an arrow function */}
          <TouchableOpacity
            onPress={() => navigation.navigate('VehicleList')}
            style={styles.vehiclesListButton}
          >
            <Text style={styles.vehiclesListText}>Vehicles List</Text>
            <Icon name="chevron-right" size={24} color="#333" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

// --- Styles (no changes needed here) ---
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#C1C7D0',
    margin: 16,
    overflow: 'hidden',
  },
  topSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  dateTimeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  timeText: {
    fontWeight: 'normal',
  },
  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  assignedBadge: {
    backgroundColor: '#2A65D9', // Blue
  },
  acceptedBadge: {
    backgroundColor: '#36B37E', // Green
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  separator: {
    height: 0.5,
    backgroundColor: '#D3D3D3',
  },
  middleSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
  },
  locationDetails: {
    marginLeft: 10,
    flex: 1,
  },
  locationText: {
    fontSize: 14,
    color: '#444',
    marginBottom: 8,
    lineHeight: 20,
  },
  vehicleText: {
    fontSize: 14,
    color: '#555',
  },
  vehicleCount: {
    fontWeight: 'bold',
    color: '#172B4D',
  },
  acceptButton: {
    backgroundColor: '#00D27A', // Bright Green
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  acceptedActionsContainer: {
    width: '100%',
  },
  rowButtons: {
    flexDirection: 'row',
  },
  getDirectionsButton: {
    flex: 1,
    backgroundColor: '#2A65D9', // Blue
    paddingVertical: 14,
    alignItems: 'center',
  },
  startScheduleButton: {
    flex: 1,
    backgroundColor: '#00D27A', // Bright Green
    paddingVertical: 14,
    alignItems: 'center',
  },
  vehiclesListButton: {
    backgroundColor: '#FCE4A7', // Tan/Beige
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  vehiclesListText: {
    color: '#333',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default InspectionCard;