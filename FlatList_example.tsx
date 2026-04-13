import React, { useRef, useState } from 'react';
import {
  FlatList,
  View,
  Text,
  StyleSheet,
  RefreshControl,
  Button,
} from 'react-native';

type ItemType = {
  id: string;
  title: string;
};

export default function FlatListMasterDemo() {
  // ✅ ALL HOOKS AT TOP (IMPORTANT)
  const flatListRef = useRef<FlatList<ItemType> | null>(null);

  const [data, setData] = useState<ItemType[]>(
    Array.from({ length: 20 }, (_, i) => ({
      id: i.toString(),
      title: `Item ${i + 1}`,
    }))
  );

  const [refreshing, setRefreshing] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [visibleItems, setVisibleItems] = useState<string[]>([]);

  // ✅ STABLE VIEWABILITY HANDLER (NO HOOK ERROR)
  const onViewableItemsChanged = useRef(
    ({ viewableItems }: any) => {
      setVisibleItems(viewableItems.map((v: any) => v.item.id));
    }
  ).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  // 🔄 Pagination
  const fetchMore = () => {
    if (loadingMore) return;

    setLoadingMore(true);

    const more = Array.from({ length: 10 }, (_, i) => ({
      id: (data.length + i).toString(),
      title: `Item ${data.length + i + 1}`,
    }));

    setTimeout(() => {
      setData((prev) => [...prev, ...more]);
      setLoadingMore(false);
    }, 1000);
  };

  // 🔄 Refresh
  const onRefresh = () => {
    setRefreshing(true);

    setTimeout(() => {
      setData(
        Array.from({ length: 20 }, (_, i) => ({
          id: i.toString(),
          title: `Item ${i + 1}`,
        }))
      );
      setRefreshing(false);
    }, 1500);
  };

  // 📦 Render item
  const renderItem = ({ item }: { item: ItemType }) => {
    const isVisible = visibleItems.includes(item.id);

    return (
      <View
        style={[
          styles.item,
          selectedId === item.id && styles.selectedItem,
          !isVisible && styles.blurItem,
        ]}
      >
        <Text onPress={() => setSelectedId(item.id)}>
          {item.title}
        </Text>
      </View>
    );
  };

  return (
    <>
      {/* 🔝 Scroll to Top */}
      <Button
        title="Scroll to Top"
        onPress={() =>
          flatListRef.current?.scrollToOffset({ offset: 0, animated: true })
        }
      />

      <FlatList
        ref={flatListRef}
        data={data}
        renderItem={renderItem}

        // 🧱 Core
        keyExtractor={(item) => item.id}
        extraData={selectedId}

        // 📐 Layout
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: 'space-between',
          marginBottom: 10,
        }}

        // 🧩 Components
        ListHeaderComponent={<Text style={styles.header}>Header</Text>}
        ListFooterComponent={
          loadingMore ? <Text style={styles.footer}>Loading...</Text> : null
        }
        ListEmptyComponent={<Text style={styles.empty}>No Data</Text>}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}

        // ⚡ Performance
        initialNumToRender={2}

        // 🔄 Refresh
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }

        // 🎯 Pagination
        onEndReached={fetchMore}
        onEndReachedThreshold={0.5}

        // 👀 Viewability (IMPORTANT)
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}

        showsVerticalScrollIndicator={false}
      />
    </>
  );
}

const styles = StyleSheet.create({
  item: {
    height: 100,
    width: '48%',
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedItem: {
    backgroundColor: '#cce5ff',
  },
  blurItem: {
    opacity: 0.3, // 👈 blur/fade effect
  },
  header: {
    fontSize: 20,
    padding: 10,
  },
  footer: {
    padding: 10,
    textAlign: 'center',
  },
  empty: {
    textAlign: 'center',
    marginTop: 20,
  },
});