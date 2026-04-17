import React from 'react';
import {
  View,
  Text,
  Button,
  Linking,
  Alert,
  StyleSheet,
} from 'react-native';

export default function LinkingExamplee() {

  //  Reusable safe opener 
  const openSafeURL = async (url: string, fallbackMsg: string) => {
    try {
      const supported = await Linking.canOpenURL(url);

      if (!supported) {
        Alert.alert('Error', fallbackMsg);
        return;
      }

      await Linking.openURL(url);
    } catch (error) {
      console.log('Linking Error:', error);
      Alert.alert('Error', 'Something went wrong');
    }
  };

  // Open Website
  const openWebsite = () => {
    openSafeURL('https://google.com', 'Cannot open browser');
  };

  // Call
  const makeCall = () => {
    openSafeURL('tel:8799265744', 'Cannot open dialer');
  };

  // Email
  const sendEmail = () => {
    openSafeURL('mailto:khushi@gmail.com', 'No email app found');
  };

  // Open App Settings
  const openSettings = async () => {
    try {
      await Linking.openSettings();
    } catch (error) {
      Alert.alert('Error', 'Cannot open settings');
    }
  };

  // Open Google Maps
  const openMaps = () => {
    const url = 'https://www.google.com/maps?q=Ahmedabad';
    openSafeURL(url, 'Cannot open maps');
  };
  const openwsp = () => {
    const url = 'https://wa.me/918799265744';
    openSafeURL(url, 'Cannot open whatsapp');
  };



  return (
    <View style={styles.container}>
      <Text style={styles.title}>Linking Example</Text>

      <Button title="Open Website 🌐" onPress={openWebsite} />
      <Button title="Call 📞" onPress={makeCall} />
      <Button title="Send Email 📧" onPress={sendEmail} />
      <Button title="Open Settings ⚙️" onPress={openSettings} />
      <Button title="Open Google Maps 🗺️" onPress={openMaps} />
      <Button title="Open WhatsApp 🗺️" onPress={openwsp} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    gap: 12,
    padding: 20,
  },
  title: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
  },
});