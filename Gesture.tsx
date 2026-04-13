import React, { useRef } from 'react';
import { View, PanResponder, Animated } from 'react-native';

const GestureEx = () => {
  const position = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,

      onPanResponderGrant:() =>{ console.log("Start");
      },


      onPanResponderMove: (e, gesture) => {
        position.setValue({ x: gesture.dx, y: gesture.dy });
        console.log( gesture.dx, gesture.dy );
      },

      onPanResponderRelease: () => {
        position.setValue({ x: 0, y: 0 });
      },
    })
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={{
        width: 100,
        height: 100,
        backgroundColor: 'blue',
        transform: position.getTranslateTransform(),
      }}
    />
  );
};

export default GestureEx;