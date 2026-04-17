import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { usePermission } from './UsePermission';
import { App_Permissions } from './PermissionMap';
import { openAppSettings } from './Permission_Core';
import PermissionGate from './Permission_Gate';

const PermissionsfolderExample = () => {
  const camera = usePermission(App_Permissions.CAMERA);
  const mic = usePermission(App_Permissions.MICROPHONE);

  if (camera.loading || mic.loading) {
    return (
      <View style={styles.center}>
        <Text>Loading permissions...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      
      {/* 📷 Camera */}
      <Text style={styles.title}>Camera Status: {camera.status}</Text>

      <PermissionGate
        status={camera.status}
        onRequest={async () => {
          const result = await camera.request();
          if (result === 'blocked') {
            openAppSettings();
          }
        }}
      >
        <Text style={styles.success}>📷 Camera Access Granted</Text>
      </PermissionGate>

      <Button
        title="Request Camera"
        onPress={async () => {
          const result = await camera.request();
          if (result === 'blocked') openAppSettings();
        }}
      />

      {/* 🎤 Microphone */}
      <Text style={styles.title}>Mic Status: {mic.status}</Text>

      <Button
        title="Request Microphone"
        onPress={async () => {
          const result = await mic.request();
          if (result === 'blocked') openAppSettings();
        }}
      />
    </View>
  );
};

export default PermissionsfolderExample;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    gap: 15,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  success: {
    color: 'green',
    marginVertical: 10,
  },
});