import React from "react";
import { View, Image, StyleSheet, Dimensions } from "react-native";
// import CarInspectionLoader from "../components/CarInspectionLoader";

const { width, height } = Dimensions.get("window");

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      {/* Background Squares */}
      <View style={[styles.square, { top: 50, left: 40 }]} />
      <View style={[styles.square, { top: 200, right: 30 }]} />
      <View style={[styles.square, { bottom: 150, left: 100 }]} />
      <View style={[styles.square, { bottom: 100, right: 70 }]} />
      <View style={[styles.square, { top: height / 2, left: width / 2.5 }]} />

      {/* Centered Logo */}
      <Image
        source={require("../assets/otobids_logo.png") }
        style={styles.logo}
        resizeMode="contain"
      />
      {/* <CarInspectionLoader /> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  square: {
    position: "absolute",
    width: 50,
    height: 50,
    backgroundColor: "#00000010", // Low opacity black
    borderRadius: 4,
  },
  logo: {
    width: 200,
    height: 200,
  },
});

export default SplashScreen;
