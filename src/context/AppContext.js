// context/AppContext.js
import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login, verifyOtp } from '../services/transformes';

// const jsonTemp = 

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // Splash will show during this
  const [inspectionJson, setInspectionJson] = useState([]);
  

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) setUser(storedUser);
      console.log('Stored user:', storedUser);
    } catch (error) {
      console.log('Error checking login status:', error);
    } finally {
      setTimeout(() => setIsLoading(false), 1500); // simulate splash delay
    }
  };



    const requestOtp = async (phone) => {
    // console.log("Requesting OTP for:", phone);
    const res = await login(phone);
    if (res.success) console.log(phone);
    return res;
  };

  const confirmOtp = async (mobile, otp) => {
    const res = await verifyOtp(mobile, otp);
    console.log("Confirm OTP response:", res);
    if (res.success) {
      setUser(res.token);
    }
    return res;
  };



  const logout = async () => {
    await AsyncStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AppContext.Provider value={{ setUser,user, isLoading,requestOtp,confirmOtp,logout }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
