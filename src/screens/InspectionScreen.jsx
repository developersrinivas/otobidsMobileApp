import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import Header from '../components/Header';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../constants/Colors';

// --- Data for the list ---
// This array holds the information for each inspection category.
const INSPECTION_DATA = [
  { id: '1', title: 'General Information', completed: 0, total: 2 },
  { id: '2', title: 'Exterior Inspection', completed: 0, total: 16 },
  {
    id: '3',
    title: 'Headlights and Indictaor Inspection',
    completed: 0,
    total: 11,
  },
  {
    id: '4',
    title: 'Interior Inspection',
    completed: 1,
    total: 8,
    hasWarning: true,
  },
  {
    id: '5',
    title: 'Infotainment, Electrical Sytem and Accessories Check',
    completed: 0,
    total: 12,
  },
  { id: '6', title: 'Air Condition System Check', completed: 0, total: 7 },
  { id: '7', title: 'Engine Health and Diagnosis', completed: 0, total: 25 },
  { id: '8', title: 'Transmission System Diagnosis', completed: 0, total: 8 },
];

// --- Reusable component for each row in the list ---
const InspectionItem = ({ item }) => (
  <TouchableOpacity style={styles.itemContainer}>
    {/* Title of the inspection category */}
    <Text style={styles.itemTitle}>{item.title}</Text>

    {/* Right side content: progress, warning icon, and arrow */}
    <View style={styles.itemRightContainer}>
      <Text
        style={[styles.itemProgress, item.hasWarning && styles.warningText]}
      >
        {`${item.completed}/${item.total}`}
      </Text>

      {/* Conditionally render the warning icon */}
      {item.hasWarning ? (
        <Text style={styles.warningIcon}>⚠️</Text>
      ) : (
        <Icon name="chevron-right" size={30} color="#555" />
      )}
    </View>
  </TouchableOpacity>
);

// --- Main Screen Component ---
const InspectionScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <Header />

      {/* List of Inspection Items */}
      <FlatList
        data={INSPECTION_DATA}
        renderItem={({ item }) => <InspectionItem item={item} />}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.completedButton}>
          <Text style={styles.completedButtonText}>Completed</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.refreshButton}>
          <Icon name="refresh" size={30} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

// --- Stylesheet for all components ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerIcon: {
    fontSize: 24,
    color: '#333',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0D1F3C',
    letterSpacing: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 22,
    borderBottomWidth: 1,
    borderBottomColor: '#ECECEC',
  },
  itemTitle: {
    fontSize: 16,
    color: '#333',
    flex: 1, // Allows text to wrap if it's long
    marginRight: 10,
  },
  itemRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  itemProgress: {
    fontSize: 16,
    color: '#555',
    fontWeight: '500',
  },
  warningText: {
    color: '#D32F2F', // Red color for warning progress text
  },
  warningIcon: {
    fontSize: 20,
    color: '#FFC107', // Yellow/amber color for the icon
    marginLeft: 10,
  },
  arrowIcon: {
    fontSize: 20,
    color: '#BDBDBD',
    marginLeft: 15,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    // padding: 15,
    backgroundColor: colors.primary,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    gap: 2,
  },
  completedButton: {
    flex: 1,
    backgroundColor: '#E0E0E0',
    paddingVertical: 15,
    borderRadius: 1,
    alignItems: 'center',
    // marginRight: 10,
  },
  completedButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: 'bold',
  },
  refreshButton: {
    backgroundColor: '#1849f5',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  refreshIcon: {
    fontSize: 20,
  },
});

export default InspectionScreen;