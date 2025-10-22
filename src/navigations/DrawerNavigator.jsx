  import React from 'react';
  import { createDrawerNavigator } from '@react-navigation/drawer';
  import { widthPercentageToDP as wp } from '../utils/widthPercentageToDP';

  // --- Import your custom sidebar and all screen components ---
  import Sidebar from '../components/SideBar';
  import HomeScreen from '../screens/HomeScreen';
  // Assuming you have these other screens created:
  // import ServiceAssigned from '../screens/ServiceAssigned';
  // import PaidUnpaid from '../screens/PaidUnpaid';
  // import Notifications from '../screens/Notifications';
  // import Address from '../screens/Address';
  // import Language from '../screens/Language';

  // --- Define Route Names (or import them) ---
  const routes = {
    HOME: 'Home',
    SERVICE_ASSIGNED: 'ServiceAssigned',
    PAID_UNPAID: 'PaidUnpaid',
    NOTIFICATIONS: 'Notifications',
    ADDRESS: 'Address',
    LANGUAGE: 'Language',
  };

  const Drawer = createDrawerNavigator();

  const DrawerNavigator = () => {
    return (
      <Drawer.Navigator
        initialRouteName={routes.HOME}
        // Use the custom Sidebar component for the drawer's content
        drawerContent={(props) => <Sidebar {...props} />}
        screenOptions={{
          headerShown: false, // Hides the default header, as your screens have a custom one
          drawerStyle: {
            width: wp(86), // Sets the width of the drawer
            backgroundColor: '#ffffff',
          },
          unmountOnBlur: true, // Unmounts screens when they lose focus to save memory
        }}
      >
        {/* --- Define all the screens that will be accessible from the drawer --- */}
        <Drawer.Screen name={routes.HOME} component={HomeScreen} />
        
        {/* You can add all your other screens here. 
          For now, I am commenting them out. 
          Uncomment them once you have created the screen components.
        */}
        
        {/* <Drawer.Screen name={routes.SERVICE_ASSIGNED} component={ServiceAssigned} />
        <Drawer.Screen name={routes.PAID_UNPAID} component={PaidUnpaid} />
        <Drawer.Screen name={routes.NOTIFICATIONS} component={Notifications} />
        <Drawer.Screen name={routes.ADDRESS} component={Address} />
        <Drawer.Screen name={routes.LANGUAGE} component={Language} /> 
        */}
      </Drawer.Navigator>
    );
  };

  export default DrawerNavigator;
