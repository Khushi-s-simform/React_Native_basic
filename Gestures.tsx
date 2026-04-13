import React from "react";
import { View, Text, StyleSheet } from "react-native";
import {
  GestureHandlerRootView,
  PanGestureHandler,
} from "react-native-gesture-handler";
import { PanGesture } from "react-native-gesture-handler/lib/typescript/handlers/gestures/panGesture";

export default function swipeExGestures () {
    const handleGesture = (event: any) => {
        const {translationX} = event.nativeEvent;

        console.log("Swipe X:" , translationX);
        
    }

    return (
        <GestureHandlerRootView style={{ flex:1}}>
            <View style={styles.container}>
                <PanGestureHandler onGestureEvent={handleGesture}>
                    <View style={styles.box}>
                    <Text style={styles.text}>Swipe Me</Text>
                    </View>
                </PanGestureHandler>

            </View>
        </GestureHandlerRootView>
    )
}
const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    box: {
      width: 150,
      height: 150,
      backgroundColor: "blue",
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 10,
    },
    text: {
      color: "white",
      fontWeight: "bold",
    },
  });