import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  Dimensions,
} from 'react-native';
import React from 'react';
/* import { Activity } from 'lucide-react-native/icons'; */
import { useSafeAreaInsets } from 'react-native-safe-area-context';
 
export default function SafeAreaEX() {
  const insets = useSafeAreaInsets();
  let ScreenHeight =
    Dimensions.get('window').height - insets.top - insets.bottom;
  const loaderStyle = styles(ScreenHeight);
  return (
    <View style={loaderStyle.container}>
      <View>
        <ActivityIndicator />
        <Text>Loading State</Text>
      </View>
    </View>
  );
}
 
const styles = (height: number) =>
  StyleSheet.create({
    container: {
      position: 'absolute',
      width: '100%',
      height: height,
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
 
 