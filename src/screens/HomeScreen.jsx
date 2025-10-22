import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
} from 'react-native';
import {Calendar} from 'react-native-calendars';
import Header from '../components/Header'; // Assuming your Header component can handle these props
import InspectionCard from '../components/InspectionCard'; // Your existing InspectionCard component
import { colors } from '../constants/Colors';

// --- Sample Data: An array of 10 inspection objects ---
const inspectionsData = [
  {
    id: '1',
    date: '19 OCT',
    time: '02:00 PM',
    location: 'Sita Rama Warehouse, Juvvalapalem Road, Bhimavaram - 534202',
    vehicleCount: 15,
  },
  {
    id: '2',
    date: '19 OCT',
    time: '03:30 PM',
    location: 'Anjaneya Logistics, Undi Road, Chinamiram, Bhimavaram - 534204',
    vehicleCount: 8,
  },
  {
    id: '3',
    date: '20 OCT',
    time: '04:00 PM',
    location: 'Padmavathi Cold Storage, Mentey Vari Thota, Bhimavaram - 534201',
    vehicleCount: 22,
  },
  {
    id: '4',
    date: '20 OCT',
    time: '05:15 PM',
    location: 'Sri Venkateswara Godowns, Rayalam, West Godavari - 534235',
    vehicleCount: 11,
  },
  {
    id: '5',
    date: '21 OCT',
    time: '06:00 PM',
    location: 'Delta Cargo Movers, Industrial Estate, Bhimavaram - 534203',
    vehicleCount: 18,
  },
  {
    id: '6',
    date: '21 OCT',
    time: '09:00 AM',
    location: 'Ganga Warehouse, Narasimharaopeta, Eluru - 534001',
    vehicleCount: 5,
  },
  {
    id: '7',
    date: '22 OCT',
    time: '10:30 AM',
    location: 'Krishna Logistics Hub, Tadepalligudem Bypass, West Godavari - 534101',
    vehicleCount: 30,
  },
  {
    id: '8',
    date: '22 OCT',
    time: '11:00 AM',
    location: 'Godavari Goods & Storage, Kovvur, West Godavari - 534350',
    vehicleCount: 12,
  },
  {
    id: '9',
    date: '23 OCT',
    time: '12:30 PM',
    location: 'Coastal Carriers, Nidadavole, West Godavari - 534301',
    vehicleCount: 9,
  },
  {
    id: '10',
    date: '23 OCT',
    time: '01:00 PM',
    location: 'Rajahmundry Central Warehouse, Dowleswaram, East Godavari - 533125',
    vehicleCount: 25,
  },
];

// Define colors for the calendar theme


const HomeScreen = () => {
  const [filteredInspections, setFilteredInspections] = useState(inspectionsData);
  const [isLoading, setIsLoading] = useState(false);
  const [isCalendarVisible, setCalendarVisible] = useState(false);

  // State for calendar selection
  const [markedDates, setMarkedDates] = useState({});
  const [startDate, setStartDate] = useState(null);

  // State for the title text
  const [title, setTitle] = useState('');

  // Function to get today's date in 'DD MMM' format
  const getTodayString = () => {
    return new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase();
  };

  // Set the initial title when the component mounts
  useEffect(() => {
    const todayStr = getTodayString();
    const todayInspections = inspectionsData.filter(item => item.date === todayStr);
    setTitle(`Today's Inspections (${todayInspections.length})`);
  }, []);
  
  // Helper function to parse "DD MMM" string into a Date object for the current year
  const parseDate = (dateString) => {
    const currentYear = new Date().getFullYear();
    return new Date(`${dateString} ${currentYear}`);
  };
  
  // --- Calendar Logic ---
  const onDayPress = (day) => {
    // If a full range is already selected, the next press starts a new range.
    if (startDate && markedDates[startDate]?.endingDay && Object.keys(markedDates).length > 1) {
        setStartDate(day.dateString);
        setMarkedDates({
            [day.dateString]: { startingDay: true, color: colors.primary, textColor: colors.white, endingDay: true },
        });
    }
    // If no start date is selected, start a new range.
    else if (!startDate) {
        setStartDate(day.dateString);
        setMarkedDates({
            [day.dateString]: { startingDay: true, color: colors.primary, textColor: colors.white, endingDay: true },
        });
    }
    // If a start date is selected, create the full range.
    else {
        let start = new Date(startDate);
        let end = new Date(day.dateString);

        if (start > end) {
            [start, end] = [end, start]; // Swap dates if end is before start
        }

        let newMarkedDates = {};
        for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
            const dateStr = d.toISOString().split('T')[0];
            const isStartingDay = d.getTime() === start.getTime();
            const isEndingDay = d.getTime() === end.getTime();

            newMarkedDates[dateStr] = {
                // Use dark color for start/end, light color for middle days
                color: isStartingDay || isEndingDay ? colors.primary : colors.primaryLight,
                // Use white text for start/end, dark text for middle days
                textColor: isStartingDay || isEndingDay ? colors.white : colors.primary,
                startingDay: isStartingDay,
                endingDay: isEndingDay,
            };
        }
        setMarkedDates(newMarkedDates);
    }
  };

  const handleApplyFilter = () => {
    const dates = Object.keys(markedDates);
    if (dates.length === 0) return;

    // Reliably find the start and end dates from the markedDates object
    const startFilterDateStr = dates.find(date => markedDates[date].startingDay);
    const endFilterDateStr = dates.find(date => markedDates[date].endingDay);
    
    if (!startFilterDateStr || !endFilterDateStr) return;

    setCalendarVisible(false);
    setIsLoading(true);

    const startFilterDate = new Date(startFilterDateStr);
    const endFilterDate = new Date(endFilterDateStr);
    
    // Format title for display
    const startTitle = startFilterDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short'});
    const endTitle = endFilterDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short'});
    setTitle(`Inspections: ${startTitle} - ${endTitle}`);


    // Simulate loading
    setTimeout(() => {
      const filteredData = inspectionsData.filter(item => {
        const itemDate = parseDate(item.date);
        return itemDate >= startFilterDate && itemDate <= endFilterDate;
      });
      setFilteredInspections(filteredData);
      setIsLoading(false);
    }, 1500);
  };
  
  const handleClearFilter = () => {
    setCalendarVisible(false); // Close the modal
    setIsLoading(true);
    // Reset calendar state
    setMarkedDates({});
    setStartDate(null);
    // Reset main screen state
    setFilteredInspections(inspectionsData);
    const todayStr = getTodayString();
    const todayInspections = inspectionsData.filter(item => item.date === todayStr);
    setTitle(`Today's Inspections (${todayInspections.length})`);
    setTimeout(() => setIsLoading(false), 500);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        rightIconType="date"
        showRightIcon={true}
        onRightIconPress={() => setCalendarVisible(true)}
      />
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        
        {isLoading ? (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        ) : (
            <FlatList
                data={filteredInspections}
                renderItem={({ item }) => <InspectionCard inspection={item} />}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={<Text style={styles.emptyText}>No inspections found for the selected dates.</Text>}
            />
        )}
      </View>

      {/* --- Calendar Modal (Bottom Sheet) --- */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isCalendarVisible}
        onRequestClose={() => setCalendarVisible(false)}>
        <TouchableOpacity 
            style={styles.modalOverlay} 
            activeOpacity={1} 
            onPressOut={() => setCalendarVisible(false)}
        >
          <TouchableOpacity activeOpacity={1} style={styles.drawerContainer}>
            <Calendar
              style={styles.calendar}
              onDayPress={onDayPress}
              markedDates={markedDates}
              markingType={'period'}
              maxDate={new Date().toLocaleDateString('en-CA')} // YYYY-MM-DD format
              theme={{
                backgroundColor: colors.white,
                calendarBackground: colors.white,
                textSectionTitleColor: colors.secondary,
                selectedDayBackgroundColor: colors.primary,
                selectedDayTextColor: colors.white,
                todayTextColor: colors.primary,
                dayTextColor: colors.secondary,
                textDisabledColor: colors.disabled,
                dotColor: colors.primary,
                selectedDotColor: colors.white,
                arrowColor: colors.primary,
                monthTextColor: colors.secondary,
                indicatorColor: colors.primary,
                textDayFontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
                textMonthFontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
                textDayHeaderFontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
                textDayFontWeight: '400',
                textMonthFontWeight: 'bold',
                textDayHeaderFontWeight: '600',
                textDayFontSize: 16,
                textMonthFontSize: 18,
                textDayHeaderFontSize: 14,
              }}
            />
            {/* --- ACTION BUTTONS --- */}
            <View style={styles.buttonContainer}>
               <TouchableOpacity style={[styles.button, styles.clearButton]} onPress={handleClearFilter}>
                   <Text style={styles.clearButtonText}>Clear</Text>
               </TouchableOpacity>
               <TouchableOpacity style={[styles.button, styles.applyButton]} onPress={handleApplyFilter}>
                   <Text style={styles.applyButtonText}>Apply Filter</Text>
               </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#F4F5F7',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#172B4D',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  listContent: {
    paddingBottom: 16,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#6B778C',
  },
  // --- Modal Styles for Bottom Sheet ---
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  drawerContainer: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    paddingBottom: 30, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  calendar: {
    borderRadius: 10,
    marginHorizontal: 10,
  },
  // --- NEW Styles for Buttons ---
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  button: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  clearButton: {
    backgroundColor: colors.lightBlue,
  },
  clearButtonText: {
    color: colors.secondary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  applyButton: {
    backgroundColor: colors.primary,
  },
  applyButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;