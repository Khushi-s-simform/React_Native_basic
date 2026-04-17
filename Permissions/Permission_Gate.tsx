import React, { ReactNode } from 'react';
import { View, Text, Button } from 'react-native';

type Status = 'granted' | 'denied' | 'blocked' | 'unavailable';

type Props = {
  status: Status;
  onRequest: () => void;
  children: ReactNode;
};

const PermissionGate = ({ status, onRequest, children }: Props) => {
  
  if (status === 'granted') {
    return <>{children}</>;
  }

  if (status === 'blocked') {
    return (
      <View>
        <Text>Permission blocked. Enable from settings.</Text>
        <Button title="Open Settings" onPress={onRequest} />
      </View>
    );
  }

  if (status === 'denied') {
    return (
      <View>
        <Text>Permission required</Text>
        <Button title="Allow" onPress={onRequest} />
      </View>
    );
  }

  return (
    <View>
      <Text>Feature not available</Text>
    </View>
  );
};

export default PermissionGate;