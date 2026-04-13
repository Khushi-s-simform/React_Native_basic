import {
  View,
  Text,
  StyleSheet,
  PanResponder,
  Animated,
  Alert,
} from 'react-native';
import React, { useRef } from 'react';
 
const DragableSquare = () => {
  const pan = useRef(new Animated.ValueXY()).current;
 
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: () => {
        // This "flattens" the offset so the next drag starts
        // from where the last one ended.
        pan.extractOffset();
      },
    }),
  ).current;
 
  return (
    <Animated.View
      style={[
        style.Sq,
        style.center,
        {
          transform: [{ translateX: pan.x }, { translateY: pan.y }],
        },
      ]}
      {...panResponder.panHandlers}
    >
      <Text style={style.text}>Drag Me</Text>
    </Animated.View>
  );
};
 
const GeastureMove = () => {
  return (
    <View
      style={[style.Sq, style.center]}
      onStartShouldSetResponder={() => true}
      onResponderMove={e => {
        console.log(e.nativeEvent.locationX, e.nativeEvent.locationY);
      }}
      onResponderRelease={e => {
        console.log(
          'final : ' + e.nativeEvent.locationX,
          e.nativeEvent.locationY,
        );
      }}
    >
      <Text style={style.text}>Drag Me</Text>
    </View>
  );
};
 
const Swap = () => {
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
 
  return (
    <View
      style={{
        width: 300,
        height: 200,
        backgroundColor: 'orange',
        justifyContent: 'center',
        alignItems: 'center',
      }}
      onStartShouldSetResponder={() => true}
      onResponderGrant={e => {
        touchStartX.current = e.nativeEvent.pageX;
        touchStartY.current = e.nativeEvent.pageY;
        console.log('Started at: ', touchStartX.current, touchStartY.current);
      }}
      onResponderRelease={e => {
        const touchEndX = e.nativeEvent.pageX;
        const touchEndY = e.nativeEvent.pageY;
        const distanceX = touchEndX - touchStartX.current;
        const distanceY = touchEndY - touchStartY.current;
 
        console.log('Distance traveled: ', distanceX);
        console.log('Distance traveled: ', distanceY);
 
        if (distanceX > 50) {
          console.log('swipe right');
        } else if (distanceX < -50) {
          console.log('swipe left');
        } else if (distanceY > 50) {
          console.log('swipe down');
        } else if (distanceY < -50) {
          console.log('swipe up');
        }
      }}
    >
      <Text>Swipe Area</Text>
    </View>
  );
};
 
export default function GestureExample() {
  return (
    <View style={style.container}>
     {/*  <DragableSquare/>
      <GeastureMove/> */}
      <Swap />
    </View>
  );
}
 
const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  Sq: {
    width: 200,
    height: 200,
    backgroundColor: '#272EF5',
    borderRadius: 20,
  },
  text: {
    color: 'white',
  },
});
 
 