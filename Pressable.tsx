import React, { useState } from "react";
import { Pressable, Text, StyleSheet } from "react-native";

const styles = StyleSheet.create({
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  text: {
    color: "white",
    fontWeight: "bold",
  },
});

function PressableEx() {
  const [pressed, setPressed] = useState(false);

  return (
    <Pressable
      style={[
        styles.button,
        { backgroundColor: pressed ? "gray" : "blue" }, 
      ]}
      hitSlop={10}
      /* pressRetentionOffset={{top:20 , bottom:20}} */
      onPress={() => setPressed(!pressed)} 
    >
      <Text style={styles.text}>Click Me</Text>
    </Pressable>
  );
}

export default PressableEx;