import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

export default function ResponsiveImageExample() {
  const { width, height, scale, fontScale } = useWindowDimensions();

  const isTablet = width > 600;

  return (
    <View style={styles.container}>
      
      {/* Responsive Image */}
      <Image
        source={{ uri: 'https://picsum.photos/500' }}
        style={{
          width: width * 0.9,         
          height: height * 0.3,        
          borderRadius: 12,
        }}
        resizeMode="cover"
      />
      
      {/* Responsive Text */}
      <Text
        style={{
          fontSize: 18 * fontScale,
          marginTop: 20,
        }}
      >
        This text respects font scaling
      </Text>

      {/* Device Type */}
      <Text style={{ marginTop: 10 }}>
        {isTablet ? "Tablet Layout" : "Mobile Layout"}
      </Text>

      {/* Scale Info */}
      <Text style={{ marginTop: 10 }}>
        Pixel Density: {scale}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
});