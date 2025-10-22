import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppContext } from '../context/AppContext';
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import VehicleListScreen from '../screens/VehicleListScreen';
import VehicleCheckScreen from '../screens/VehicleCheckScreen';
// Import other screens you will navigate to from the sidebar here
import AddCarScreen from '../screens/AddCarScreen';
import InspectionScreen from '../screens/InspectionScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const { user, isLoading } = useAppContext();
  console.log("User in AppNavigator:", user);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      {user ? (
        // If logged in, the StackNavigator will be used.
        // The HomeScreen within this stack will manage the custom sidebar.
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="VehicleList" component={VehicleListScreen} />
          <Stack.Screen name="VechicleCheck" component={VehicleCheckScreen} />
          <Stack.Screen name="AddCar" component={AddCarScreen} />
          <Stack.Screen name="InspectionScreen" component={InspectionScreen} />
          {/* Add other screens here that you want to navigate to */}
          {/* e.g., <Stack.Screen name="ServiceAssigned" component={ServiceAssignedScreen} /> */}
        </Stack.Navigator>
      ) : (
        // If not logged in, show the Login screen
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
};

export default AppNavigator;

