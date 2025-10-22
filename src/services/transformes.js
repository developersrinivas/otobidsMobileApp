import axios from "axios";
import { getBaseUrl, URLs } from "./apis";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BASIC_AUTH = {
  username: "prasad",
  password: "prasad@123",
};

export async function login(mobileNumber) {
  console.log("login service called", mobileNumber);
  const url = getBaseUrl() + URLs.GENERATE_OTP.path;
  console.log(url);

  try { // ✅ Added try block
    const resp = await axios.post(
      url,
      { mobileNumber, otp: "" },
      {
        auth: BASIC_AUTH,
        headers: { "Content-Type": "application/json" },
      }
    );
    console.log(resp.data);
    return resp.data;
  } catch (error) { // ✅ Added catch block
    console.error("Error in login service:", error.response?.data || error.message);
    // Return a consistent error format
    return { success: false, message: "Could not connect to the server." };
  }
}

export async function verifyOtp(mobileNumber, otp) {
  const url = getBaseUrl() + URLs.SUBMIT_OTP.path;

  try { // ✅ Added try block
    const resp = await axios.post(
      url,
      {
        mobileNumber,
        otp,
        userType: "GARAGE_USER",
      },
      {
        auth: BASIC_AUTH,
        headers: { "Content-Type": "application/json" },
      }
    );
    console.log(resp.data);
    // Your existing logic here is good!
    if (resp.data && typeof resp.data.token === "string") {
      return { success: true, token: resp.data.token };
    }
    return { success: false, message: resp.data?.message || "Invalid OTP" };
  } catch (error) { // ✅ Added catch block
    console.error("Error in verifyOtp service:", error.response?.data || error.message);
    return { success: false, message: "An error occurred during OTP verification." };
  }
}