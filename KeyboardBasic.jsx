import { View, Text , Keyboard } from 'react-native'
import React , { useEffect } from 'react'

const KeyboardBasic = () => {
  return (
    useEffect(() => {
        const showSub = Keyboard.addListener('keyboardDidShow', () => {
          console.log('Keyboard is visible');
        });
      
        const hideSub = Keyboard.addListener('keyboardDidHide', () => {
          console.log('Keyboard is hidden');
        });
      
        return () => {
          showSub.remove();
          hideSub.remove();
        };
      }, [])
      
  )
}

export default KeyboardBasic