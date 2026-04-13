import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Example() {
  return (
    <View style={styles.container}>
      <View
        style={styles.box}
        accessible={true}
        accessibilityRole="button"
        onStartShouldSetResponder={() => true}
        onResponderRelease={() => console.log("Pressed")}
      >
        <Text style={styles.text}>Click Me</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    backgroundColor: 'blue',
    padding: 20,
    borderRadius: 10,
  },
  text: {
    color: 'white',
  },
});
