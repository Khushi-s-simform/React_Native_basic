import React from 'react';
import { View, Button, Alert, Platform } from 'react-native';
import { request, PERMISSIONS, RESULTS, openSettings } from 'react-native-permissions';

export default function PermissionExample() {

  const requestCamera = async () => {
    const permission =
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.CAMERA
        : PERMISSIONS.IOS.CAMERA;

    const result = await request(permission);
    console.log(result);
    
    //console.log('PERMISSIONS:', PERMISSIONS);
    switch (result) {
      case RESULTS.GRANTED:
        Alert.alert('Success', 'Camera permission granted');
        console.log("permission Granted");
        
        break;

      case RESULTS.DENIED:
        Alert.alert('Denied', 'Permission denied');
        console.log("permission Denied");
        
        break;

      case RESULTS.BLOCKED:
        Alert.alert(
          'Blocked',
          'Permission blocked. Open settings?',
          [
            { text: 'Cancel' },
            { text: 'Open Settings', onPress: () => openSettings },
          ]
        );
        break;

      default:
        Alert.alert('Unknown state');
    }
  };

  const requestMic = async () => {

    const permission = 
      Platform.OS === 'android' 
      ? PERMISSIONS.ANDROID.RECORD_AUDIO
      : PERMISSIONS.IOS.MICROPHONE;

      const result2 = await request(permission);
      console.log(result2 );
      
      switch(result2) {
        case RESULTS.GRANTED :
          Alert.alert('Mic Permission has been granted');
          break;
      
        case RESULTS.DENIED :
          Alert.alert('Denied', 'Permission denied');
          break;

        case RESULTS.BLOCKED :
          Alert.alert(
            'Blocked',
            'Permission blocked. Open settings?',
            [
              { text: 'Cancel' },
              { text: 'Open Settings', onPress: () => openSettings },
            ]
          );
          break;
  
        default:
          Alert.alert('Unknown state');

      }
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Button title="Request Camera Permission" onPress={requestCamera} />
      <Button title="Request Mic Permission" onPress={requestMic} />
    </View>
  );
}