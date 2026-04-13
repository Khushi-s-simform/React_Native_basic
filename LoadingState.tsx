import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Button,
  RefreshControl,
} from "react-native";

type Item = {
  id: string;
  title: string;
};

export default function LoadingStateEX() {
  const [data, setData] = useState<Item[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);

  // Fake API
  const fetchData = async (pageNumber = 1, isLoadMore = false) => {
    try {
      setError(null);

      if (isLoadMore) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      // simulate delay
      await new Promise<void>((resolve) => {
        setTimeout(() => resolve(), 1000);
      });

      // Generate fake data
      const newData: Item[] = Array.from({ length: 0 }, (_, index) => ({
        id: `${pageNumber}-${index}`,
        title: `Item ${pageNumber}-${index}`,
      }));

      if (isLoadMore) {
        setData((prev) => [...prev, ...newData]); 
      } else {
        setData(newData); 
      }

      // test error
      // throw new Error("API Failed");

      // test empty
      // if (pageNumber === 1) setData([]);

    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
      setRefreshing(false);
      setLoadingMore(false);
    }
  };

  // Initial Load
  useEffect(() => {
    fetchData(1);
  }, []);

  // Pull to refresh
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setPage(1);
    fetchData(1);
  }, []);

  // Load More (Infinite Scroll)
  const loadMore = () => {
    if (loadingMore) return;

    const nextPage = page + 1;
    setPage(nextPage);
    fetchData(nextPage, true);
  };
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>❌ {error}</Text>
        <Button title="Retry" onPress={() => fetchData(1)} />
      </View>
    );
  }


  if (data.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>📭 No items found</Text>
        <Button title="Reload" onPress={() => fetchData(1)} />
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text>{item.title}</Text>
        </View>
      )}

      // Infinite Scroll
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}

      //  Pull to Refresh
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }

      //  Footer Loader
      ListFooterComponent={
        loadingMore ? (
          <View style={{ padding: 10 }}>
            <ActivityIndicator size="small" />
          </View>
        ) : null
      }

      contentContainerStyle={{ padding: 16 }}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  item: {
    padding: 16,
    backgroundColor: "#f2f2f2",
    marginBottom: 10,
    borderRadius: 8,
  },
  errorText: {
    color: "red",
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    marginBottom: 10,
  },
});