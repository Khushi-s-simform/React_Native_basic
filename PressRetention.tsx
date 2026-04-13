import React from "react";
import { View, Pressable, Text, StyleSheet } from "react-native";

export default function PressRetentionExample() {
  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: pressed ? "gray" : "blue" },
        ]}
        pressRetentionOffset={{ top: 100, bottom: 100, left: 100, right: 100 }}        onPressIn={() => console.log("Press In")}
        onPressOut={() => console.log("Press Out")}
        onPress={() => console.log("Pressed")}
      >
        <Text style={styles.text}>Drag Me Slightly</Text>
      </Pressable>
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
    padding: 20,
    borderRadius: 10,
  },
  text: {
    color: "white",
    fontWeight: "bold",
  },
});