import React, { useRef, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  RefreshControl,
  TextInput,
  Button,
  Platform,
} from 'react-native';

export default function ScrollViewMasterDemo() {
  const scrollRef = useRef<ScrollView | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(false);
    setTimeout(() => setRefreshing(false), 2000);
  };
  

  return (
    <>
      {/* Vertical Scroll */}
      <View>
        <View style={{height: 100,width:100,alignItems:'flex-end',justifyContent:'flex-end', backgroundColor: 'red'}}>
        <Text>Helloo</Text>
        </View>
      
      </View>
      <ScrollView
        ref={scrollRef}
        style={styles.container}

        // Layout
        contentContainerStyle={{ padding: 20 }}

        // Scroll behavior
        scrollEnabled={true}
        decelerationRate="fast"

        // Events
        onScroll={(e) => {
          console.log("Y:", e.nativeEvent.contentOffset.y);
        }}
        onScrollBeginDrag={() => console.log("Start Drag")}
        onScrollEndDrag={() => console.log("End Drag")}
        onMomentumScrollBegin={() => console.log("Momentum Start")}
        onMomentumScrollEnd={() => console.log("Momentum End")}
        onContentSizeChange={(w, h) => console.log("Content:", h)}

        scrollEventThrottle={16}

        // Keyboard
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"

        // Indicators
        showsVerticalScrollIndicator={false}

        // Sticky header
        stickyHeaderIndices={[0]}

        // Refresh
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }

        // Performance
        removeClippedSubviews={true}

        // Android
        nestedScrollEnabled={true}
        overScrollMode="auto"
        persistentScrollbar={true}

        // iOS
        bounces={true}
        alwaysBounceVertical={true}
        contentInsetAdjustmentBehavior="automatic"
        scrollsToTop={true}
      >
        {/* Sticky Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Sticky Header</Text>
        </View>

        {/* Input (Keyboard demo) */}
        <TextInput style={styles.input} placeholder="Type here..." />

        {/* Button to scroll */}
        <Button
          title="Scroll to Bottom"
          onPress={() => scrollRef.current?.scrollToEnd({ animated: true })}
        />

        {/* Horizontal Carousel */}
        <ScrollView
          horizontal
          pagingEnabled
          snapToAlignment="center"
          showsHorizontalScrollIndicator={false}
          style={{ marginVertical: 20 }}
        >
          {[1, 2, 3].map((item) => (
            <View key={item} style={styles.card}>
              <Text>Card {item}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Content */}
        {[...Array(20)].map((_, i) => (
          <View key={i} style={styles.item}>
            <Text>Item {i + 1}</Text>
          </View>
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: '#2196f3',
    padding: 15,
  },
  headerText: {
    color: 'white',
    fontSize: 18,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
  },
  card: {
    width: 250,
    height: 150,
    marginRight: 10,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  item: {
    padding: 20,
  /*   margin:20, */
  /*   marginVertical: 5, */
    backgroundColor: '#f5f5f5',
  },
});

