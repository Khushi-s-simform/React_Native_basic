import React, { useState, useRef } from "react";
import { View, TextInput, Button, TextInput as RNTextInput } from "react-native";

export default function Login() {
  const [email, setEmail] = useState<string>("");
  const passwordRef = useRef<RNTextInput | null>(null);

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="email"
        value={email}
        multiline
        numberOfLines={4}
        onChangeText={setEmail}
        keyboardType="email-address"
        returnKeyType="next"
        cursorColor="red" //android
        keyboardAppearance="dark" //IOS
        textContentType="emailAddress" //IOS
        autoCapitalize="characters"
        autoComplete="email"
        onSubmitEditing={() => passwordRef.current?.focus()}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TextInput
        ref={passwordRef}
        placeholder="Password"
        secureTextEntry={true}
        returnKeyType="done"
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <Button title="Login"
       onPress={() => {
        passwordRef.current?.blur();
        console.log(email) 
        console.log("submitted ");
        
       }
    }
         />
    </View>
  );
}