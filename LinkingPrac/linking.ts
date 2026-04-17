import { Linking, Alert } from 'react-native';

export const openSafeURL = async (url: string) => {
  try {
    const supported = await Linking.canOpenURL(url);

    if (!supported) {
      Alert.alert('Error', 'No app available to handle this action');
      return;
    }

    await Linking.openURL(url);
  } catch (error) {
    console.log('Linking Error:', error);
    Alert.alert('Error', 'Something went wrong');
  }
};