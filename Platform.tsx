import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Platform,
  TouchableOpacity,
} from "react-native";

const PlatformExample = () => {
  // Platform Version Handling
  const isOldIOS =
    Platform.OS === "ios" && parseInt(Platform.Version as string, 10) < 13;

  const isAndroidNougat =
    Platform.OS === "android" && Platform.Version === 25;

  // Platform-specific component (inline)
  const CustomComponent = Platform.select({
    ios: () => <Text style={styles.special}>🍎 iOS Special Component</Text>,
    android: () => (
      <Text style={styles.special}>🤖 Android Special Component</Text>
    ),
    default: () => <Text style={styles.special}>🌍 Default Component</Text>,
  })!();

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Running on: {Platform.OS.toUpperCase()}
      </Text>

      <View style={styles.box}>
        <Text style={styles.text}>
          {Platform.OS === "ios"
            ? "This is iOS UI 🍎"
            : "This is Android UI 🤖"}
        </Text>
      </View>

      {/* 🔹 Version-based UI */}
      {isOldIOS && (
        <Text style={styles.warning}>⚠️ Old iOS Version</Text>
      )}

      {isAndroidNougat && (
        <Text style={styles.warning}>⚠️ Android Nougat</Text>
      )}

      {/* 🔹 Platform-specific Component */}
      {CustomComponent}

      {/* 🔹 Inline Platform Styling */}
      <TouchableOpacity
        style={[
          styles.button,
          Platform.OS === "ios"
            ? { backgroundColor: "purple" }
            : { backgroundColor: "green" },
        ]}
      >
        <Text style={styles.buttonText}>Press Me</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PlatformExample;

// Styles using Platform.select
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",

    ...Platform.select({
      ios: { backgroundColor: "#f2f2f2" },
      android: { backgroundColor: "#e6ffe6" },
      default: { backgroundColor: "#ffffff" },
    }),
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
  },
  box: {
    padding: 20,
    marginBottom: 20,

    ...Platform.select({
      ios: {
        borderWidth: 2,
        borderColor: "red",
      },
      android: {
        elevation: 5, // Android shadow
        backgroundColor: "#fff",
      },
    }),
  },
  text: {
    fontSize: 16,
  },
  warning: {
    color: "red",
    marginBottom: 10,
  },
  special: {
    fontSize: 16,
    marginBottom: 20,
    fontWeight: "bold",
  },
  button: {
    padding: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
  },
});