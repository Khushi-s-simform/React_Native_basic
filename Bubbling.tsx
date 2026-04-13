// 

import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function BubblingEx() {
  return (
    <View
      style={styles.parent}
      onStartShouldSetResponderCapture={() => {
        console.log("👨 Parent CAPTURED responder");
        return true; // 👈 parent blocks child
      }}
      onResponderGrant={() => {
        console.log("👨 Parent handling touch");
      }}
    >
      <Pressable
        style={styles.child}
        onPress={() => console.log("👶 Child Pressed")}
      >
        <Text>Click Me</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  parent: {
    flex: 1,
    backgroundColor: "#ffcccb",
    justifyContent: "center",
    alignItems: "center",
  },
  child: {
    backgroundColor: "#90ee90",
    padding: 20,
  },
});