import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
 
export default function PressableExample() {
  const [pressedState, setPressedState] = useState(false);
 
  return (
    <View style={styles.container}>
 
      <Pressable
        // Core
        onPress={() => Alert.alert('Pressed!')}
 
        // Press lifecycle
        onPressIn={() => {
          console.log('Press In');
          setPressedState(true);
        }}
        onPressOut={() => {
          console.log('Press Out');
          setPressedState(false);
        }}
        onLongPress={() => Alert.alert('Long Pressed!')}
        delayLongPress={700}
 
        // Movement
        //@ts-ignore
        onPressMove={(e) => {
          console.log('Moving:', e.nativeEvent.locationX);
        }}
 
        // Disable
        disabled={false}
 
        // Hit area (HitRect)
        hitSlop={10}
 
        // Press retention (PressRect)
        pressRetentionOffset={{
          top: 20,
          bottom: 20,
          left: 20,
          right: 20,
        }}
 
        // Android ripple
        android_ripple={{
          color: 'red',
          borderless: false,
        }}
 
        // Disable Android sound
        android_disableSound={false}
 
        // Hover (Web/Desktop)
        onHoverIn={() => console.log('Hover In')}
        onHoverOut={() => console.log('Hover Out')}
 
        // Style (dynamic)
        style={({ pressed }) => [
          styles.button,
          {
            backgroundColor: pressed ? '#ccc' : '#007bff',
            transform: [{ scale: pressed ? 0.95 : 1 }],
          },
        ]}
      >
        {/* Children as function */}
        {({ pressed }) => (
          <Text style={styles.text}>
            {pressed ? 'Pressed 👇' : 'Press Me 🚀'}
          </Text>
        )}
      </Pressable>
 
    </View>
  );
}
 
// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    padding: 15,
    borderRadius: 10,
    elevation: 4,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
 
 