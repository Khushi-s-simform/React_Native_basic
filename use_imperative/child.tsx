import React, { useRef, useImperativeHandle, forwardRef } from 'react';
import { TextInput } from 'react-native';

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef<TextInput | null>(null);

  useImperativeHandle(ref, () => ({
    focusInput: () => {
      inputRef.current?.focus();
    },
    clearInput: () => {
      inputRef.current?.clear();
    },
    blurInput: () => {
      inputRef.current?.blur();
    },
  }));

  return <TextInput ref={inputRef} placeholder="Type here" 
  style = {{alignSelf:'center' , margin :30, fontSize:20}}
  />;
});

export default CustomInput;