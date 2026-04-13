import React from "react";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  Image,
  ScrollView,
} from "react-native";

const ResponsiveExample = () => {
  const { width } = useWindowDimensions(); 
  const isTablet = width > 600;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Responsive App</Text>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View
          style={[
            styles.cardContainer,
            isTablet && styles.cardContainerTablet,
          ]}
        >
          {[1, 2, 3, 4, 5].map((item) => (
            <View
              key={item}
              style={[styles.card, isTablet && styles.cardTablet]}
            >
              <Image
                source={{ uri: "https://picsum.photos/200/300" }}
                style={styles.image}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default ResponsiveExample;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  title: {
    fontSize: 20,
    marginBottom: 20,
  },

  scrollContent: {
    paddingBottom: 20,
  },

  cardContainer: {
    flexDirection: "column",
  },

  cardContainerTablet: {
    flexDirection: "row",
    flexWrap: "wrap", 
    justifyContent: "space-between",
  },

  card: {
    backgroundColor: "black",
    shadowRadius:10,
    shadowOpacity:10,
    padding: 10,
    borderRadius: 2,
    marginBottom: 20
  },

  cardTablet: {
    width: "48%", // 2 cards per row
  },

  image: {
    width: "100%",
    height: 150,
    borderRadius: 2,
  },
});