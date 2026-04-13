import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';
 
const DATA = [
  { id: '1', title: 'React Native' },
  { id: '2', title: 'Accessibility' },
  { id: '3', title: 'FlatList' },
];
 
export default function AccessibilityExample() {
  const [text, setText] = useState('');
  const [checked, setChecked] = useState(false);
 
  const handleSubmit = () => {
    Alert.alert('Submitted', text || 'No input');
  };
 
  return (
    <View style={styles.container}>
 
      {/* 🔹 HEADER */}
      <Text
        accessibilityRole="header"
        accessibilityLabel="App Header"
        style={styles.header}
      >
        Accessibility Demo
      </Text>
 
      {/* 🔹 IMAGE */}
      <Image
        source={{ uri: 'https://picsum.photos/200' }}
        style={styles.image}
        accessible={true}
        accessibilityRole="image"
        accessibilityLabel="Random demo image"
        accessibilityIgnoresInvertColors={true}
      />
 
      {/* 🔹 TEXT INPUT */}
      <Text nativeID="inputLabel" style={styles.label}>
        Enter your name
      </Text>
 
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="Type here"
        accessible={true}
        accessibilityLabel="Name input field"
        accessibilityHint="Enter your name here"
        accessibilityLabelledBy="inputLabel"
        accessibilityRole="text"
      />
 
      {/* 🔹 BUTTON */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Submit button"
        accessibilityHint="Submits your entered name"
        accessibilityState={{ disabled: false }}
      >
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
 
      {/* 🔹 CHECKBOX (custom) */}
      <TouchableOpacity
        onPress={() => setChecked(!checked)}
        style={styles.checkbox}
        accessible={true}
        accessibilityRole="checkbox"
        accessibilityLabel="Accept terms and conditions"
        accessibilityState={{ checked }}
      >
        <Text>{checked ? '☑ Accepted' : '☐ Accept Terms'}</Text>
      </TouchableOpacity>
 
      {/* 🔹 LIST */}
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        accessibilityRole="list"
        renderItem={({ item }) => (
          <View
            style={styles.listItem}
            accessible={true}
            accessibilityRole="list"
            accessibilityLabel={`Item ${item.title}`}
          >
            <Text>{item.title}</Text>
          </View>
        )}
      />
 
      {/* 🔹 LIVE REGION (dynamic updates) */}
      <Text accessibilityLiveRegion="polite" style={{ marginTop: 10 }}>
        Typed: {text}
      </Text>
 
      {/* 🔹 CUSTOM ACTIONS */}
      <View
        accessible={true}
        accessibilityActions={[
          { name: 'copy', label: 'Copy text' },
          { name: 'clear', label: 'Clear text' },
        ]}
        onAccessibilityAction={(event) => {
          switch (event.nativeEvent.actionName) {
            case 'copy':
              Alert.alert('Copied', text);
              break;
            case 'clear':
              setText('');
              break;
          }
        }}
        style={styles.actionBox}
      >
        <Text>Accessibility Actions Area</Text>
      </View>
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  image: {
    width: 200,
    height: 200,
    marginVertical: 10,
  },
  label: {
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginTop: 5,
  },
  button: {
    backgroundColor: 'blue',
    padding: 12,
    marginTop: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
  },
  checkbox: {
    marginTop: 10,
  },
  listItem: {
    padding: 10,
    borderBottomWidth: 1,
  },
  actionBox: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#eee',
  },
});
 
 
 
 