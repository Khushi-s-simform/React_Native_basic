import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function TouchableExample() {
  return (
    <View style={styles.container}>
      
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.5} // 👈 opacity on press
        onPress={() => console.log("Pressed")}
      >
        <Text style={styles.text}>Click Me</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    backgroundColor: "blue",
    padding: 15,
    borderRadius: 10,
  },
  text: {
    color: "white",
    fontWeight: "bold",
  },
});