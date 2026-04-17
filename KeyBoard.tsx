import React, { useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
  Text,
  Button,
  Alert,
} from 'react-native';

export default function KeyboardEx() {
  const nameRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const phoneRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);

  const handleSubmit = () => {
    Keyboard.dismiss();
    Alert.alert('Submitted!');
  };

  useEffect(() => {
    // SHOW EVENTS
    const willShow = Keyboard.addListener('keyboardWillShow', (e) => {
      console.log('keyboardWillShow', e.endCoordinates.height);
    });

    const didShow = Keyboard.addListener('keyboardDidShow', (e) => {
      console.log('keyboardDidShow', e.endCoordinates.height);
    });

    // HIDE EVENTS
    const willHide = Keyboard.addListener('keyboardWillHide', () => {
      console.log('keyboardWillHide');
    });

    const didHide = Keyboard.addListener('keyboardDidHide', () => {
      console.log('keyboardDidHide');
    });

    // FRAME CHANGE EVENTS
    const willChangeFrame = Keyboard.addListener(
      'keyboardWillChangeFrame',
      (e) => {
        console.log('keyboardWillChangeFrame', e.endCoordinates.height);
      }
    );

    const didChangeFrame = Keyboard.addListener(
      'keyboardDidChangeFrame',
      (e) => {
        console.log('keyboardDidChangeFrame', e.endCoordinates.height);
      }
    );

    return () => {
      willShow.remove();
      didShow.remove();
      willHide.remove();
      didHide.remove();
      willChangeFrame.remove();
      didChangeFrame.remove();
    };
  }, []);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Create Account</Text>

          <TextInput
            ref={nameRef}
            placeholder="Full Name"
            style={styles.input}
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => emailRef.current?.focus()}
          />

          <TextInput
            ref={emailRef}
            placeholder="Email"
            style={styles.input}
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => phoneRef.current?.focus()}
          />

          <TextInput
            ref={phoneRef}
            placeholder="Phone Number"
            style={styles.input}
            keyboardType="phone-pad"
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => passwordRef.current?.focus()}
          />

          <TextInput
            ref={passwordRef}
            placeholder="Password"
            secureTextEntry
            style={styles.input}
            returnKeyType="done"
            blurOnSubmit={false}
            onSubmitEditing={handleSubmit}
          />

          <View style={styles.buttonContainer}>
            <Button title="Sign Up" onPress={handleSubmit} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({ 
      container: 
      { 
        flex: 1, 
      }, 
      scrollContainer: { 
        flexGrow: 1, 
        justifyContent: 'center', 
        padding: 20,
      },
      title: {
        fontSize: 24, 
        fontWeight: 'bold', 
        marginBottom: 30, 
        textAlign: 'center', 
        }, 
      input: { 
        height: 50, 
        borderWidth: 1, 
        borderColor: '#ccc',
        borderRadius: 10,
        paddingHorizontal: 15, 
        marginBottom: 15, 
      }, 
      buttonContainer: { 
        marginTop: 20,
      }, 

     });