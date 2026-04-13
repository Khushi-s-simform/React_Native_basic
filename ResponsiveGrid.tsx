import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  useWindowDimensions,
  PixelRatio,
} from 'react-native';

const DATA = Array.from({ length: 20 }).map((_, i) => ({
  id: i.toString(),
  title: `Item ${i + 1}`,
  image: `https://picsum.photos/200?random=${i}`,
}));

export default function ResponsiveGrid() {
  const { width } = useWindowDimensions();
  const fontScale = PixelRatio.getFontScale();

  const numColumns = width > 900 ? 4 : width > 600 ? 3 : 2;

  const itemSize = width / numColumns - 15;

  const renderItem = ({ item }: any) => (
    <View style={[styles.card, { width: itemSize }]}>
      <Image
        source={{ uri: item.image }}
        style={{
          width: '100%',
          height: itemSize,
          borderRadius: 10,
        }}
      />
      <Text style={{ fontSize: 14 * fontScale, marginTop: 5 }}>
        {item.title}
      </Text>
    </View>
  );

  return (
    <FlatList
      data={DATA}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      numColumns={numColumns}
      key={numColumns} // 🔥 important (re-render on column change)
      contentContainerStyle={{ padding: 10 }}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 5,
  },
});