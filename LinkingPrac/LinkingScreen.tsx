import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import LinkButton from './LinkingButton';

const LinkingExample = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Linking Example</Text>

      <LinkButton
        title="Open Google"
        url="https://google.com"
      />

      <LinkButton
        title="Call Number"
        url="tel:8799265744"
      />

      <LinkButton
        title="Send Email"
        url="mailto:khushi@gmail.com"
      />
    </View>
  );
};

export default LinkingExample;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
  },
});