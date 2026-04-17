import { View, Button } from 'react-native';
import React, { useRef } from 'react';
import CustomInput from './child';
import { StyleSheet } from 'react-native';

type InputHandle = {
  focusInput: () => void;
  clearInput: () => void;
  blurInput: () => void;
};

export default function Parent() {
  const inputRef = useRef<InputHandle | null>(null);

  return (
    <View style = {{alignSelf:'center' , margin:20  }}>
      <CustomInput ref={inputRef} />

      <Button 
        title="Focus Input"
        onPress={() => inputRef.current?.focusInput()}
      />

      <Button
        title="Clear Input"
        onPress={() => inputRef.current?.clearInput()}
      />

      <Button
        title="Blur Input"
        onPress={() => inputRef.current?.blurInput()}
      />
    </View>
  );
}
