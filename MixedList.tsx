import React, { useEffect, useState, useRef } from "react";
import {
  FlatList,
  View,
  Text,
  Image,
  Button,
  StyleSheet,
} from "react-native";

// 🔹 Types
type Item =
  | { id: string; type: "text"; content: string }
  | { id: string; type: "image"; url: string }
  | { id: string; type: "audio"; url: string };

// 🔹 Main Component
const MixedFlatList = () => {
  const [data, setData] = useState<Item[]>([]);

  useEffect(() => {
    // 🔥 Simulated API
    const apiData: Item[] = [
      { id: "1", type: "text", content: "Hello from CLI project 👋" },
      { id: "2", type: "image", url: "https://picsum.photos/400" },
      {
        id: "3",
        type: "audio",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      },
      { id: "4", type: "text", content: "Mixed content working 🚀" },
      { id: "5", type: "image", url: "https://picsum.photos/500" },
    ];

    setData(apiData);
  }, []);

  const renderItem = ({ item }: { item: Item }) => {
    switch (item.type) {
      case "text":
        return (
          <View style={styles.card}>
            <Text style={styles.text}>{item.content}</Text>
          </View>
        );

      case "image":
        return (
          <View style={styles.card}>
            <Image source={{ uri: item.url }} style={styles.image} />
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 10 }}
    />
  );
};


// 🔹 Styles
const styles = StyleSheet.create({
  card: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
  },
  text: {
    fontSize: 16,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
  },
});

export default MixedFlatList;