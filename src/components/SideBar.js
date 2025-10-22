import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppContext } from '../context/AppContext'; // Assuming you have this for logout

// --- Menu Items Configuration ---
// This array defines the items that will appear in the drawer menu.
// Each object needs a name, the route it navigates to, and an icon.
const menuItems = [
  { name: 'Home', route: 'Home', icon: 'home-variant-outline' },
  { name: 'Service Assigned', route: 'ServiceAssigned', icon: 'clipboard-check-outline' },
  { name: 'Paid/Unpaid', route: 'PaidUnpaid', icon: 'currency-inr' },
  { name: 'Notifications', route: 'Notifications', icon: 'bell-outline' },
  { name: 'Address', route: 'Address', icon: 'map-marker-outline' },
  { name: 'Language', route: 'Language', icon: 'translate' },
  // Add other navigation items here as needed
];

// --- Custom Drawer Content Component ---
const Sidebar = (props) => {
  // If you are using a context for authentication, you can get user and logout here.
  const { user, logout } = useAppContext();

  const handleLogout = () => {
    if (logout) {
      logout();
    } else {
      console.log('Logout pressed');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* --- Profile Section --- */}
        <View style={styles.profileSection}>
          <Image
            source={{ uri: 'https://placehold.co/100x100/F37F21/FFFFFF?text=SK' }}
            style={styles.avatar}
          />
          <Text style={styles.userName}>Suresh Kumar</Text>
          <Text style={styles.userMobile}>{user ? user.mobile : '**********'}</Text>
        </View>

        <View style={styles.separator} />

        {/* --- Navigation Items Section --- */}
        <View style={styles.menuItemsContainer}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.name}
              style={styles.menuItem}
              onPress={() => props.navigation.navigate(item.route)}
            >
              <Icon name={item.icon} size={24} color="#333" style={styles.menuIcon} />
              <Text style={styles.menuText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* --- Footer/Logout Section --- */}
      <View style={styles.footerSection}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="logout-variant" size={24} color="#D9534F" style={styles.menuIcon} />
          <Text style={[styles.menuText, styles.logoutText]}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  profileSection: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#172B4D',
  },
  userMobile: {
    fontSize: 14,
    color: '#6B778C',
    marginTop: 4,
  },
  separator: {
    height: 1,
    backgroundColor: '#EBECF0',
    marginHorizontal: 16,
  },
  menuItemsContainer: {
    padding: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  menuIcon: {
    width: 30, // Ensures text alignment
  },
  menuText: {
    marginLeft: 16,
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  footerSection: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#EBECF0',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  logoutText: {
    color: '#D9534F', // A reddish color for logout
  },
});

export default Sidebar;
