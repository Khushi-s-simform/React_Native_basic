import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useAppTheme } from './Theme';
 
interface PhotoItem {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}
 
export default function FlayListRandImg() {
  const { theme } = useAppTheme();
  const themedStyles = styles(theme);
 
  // 1. State Management
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [page, setPage] = useState(1); // Track current page
  const [isFetchingNextPage, setIsFetchingNextPage] = useState(false);
 
  // 2. Fetch Logic (Modified to support pages)
  const fetchPhotos = async (
    pageNum: number,
    shouldRefresh: boolean = false,
  ) => {
    try {
      const response = await fetch(
        `https://picsum.photos/v2/list?page=${pageNum}&limit=5`,
      );
      const data = await response.json();
      console.log(data);
 
      // If refreshing, replace data. If fetching next, append data.
      setPhotos(prev => (shouldRefresh ? data : [...prev, ...data]));
    } catch (error) {
      Alert.alert('Network Error', 'Unable to fetch images.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
      setIsFetchingNextPage(false);
    }
  };
 
  useEffect(() => {
    fetchPhotos(1);
  }, []);
 
  // 3. Load More Handler
  const handleLoadMore = () => {
    if (!isFetchingNextPage) {
      setIsFetchingNextPage(true);
      const nextPage = page + 1;
      setPage(nextPage);
      fetchPhotos(nextPage);
    }
  };
 
  const renderItem = ({ item }: { item: PhotoItem }) => (
    <View
      style={[themedStyles.card, { backgroundColor: theme.background }]}
    >
      <Image
        source={{ uri: `https://picsum.photos/id/${item.id}/400/200` }}
        style={themedStyles.image}
      />
      <View style={themedStyles.textContainer}>
        <Text style={[themedStyles.authorName, { color: theme.text }]}>
          {item.author}
        </Text>
        <Text style={[themedStyles.dimensions, { color: theme.text }]}>
          {item.width} x {item.height}
        </Text>
      </View>
    </View>
  );
 
  // 4. Refresh Handler
  const onRefresh = () => {
    setIsRefreshing(true);
    setPage(1); // Reset to first page
    fetchPhotos(1, true);
  };
 
  // ... (renderItem remains the same)
 
  return (
    <View
      style={[themedStyles.container, { backgroundColor: theme.background }]}
    >
      <FlatList
        data={photos}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={renderItem}
        contentContainerStyle={themedStyles.listPadding}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
        ListFooterComponent={
          isFetchingNextPage ? (
            <ActivityIndicator size="small" color={theme.primary} />
          ) : null
        }
      />
    </View>
  );
}
 
// Fixed Style Definition to accept theme
const styles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    centered: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    listPadding: {
      padding: 16,
      paddingBottom: 40,
    },
    header: {
      fontSize: 28,
      fontWeight: 'bold',
      marginBottom: 20,
    },
    card: {
      borderRadius: 15,
      marginBottom: 20,
      overflow: 'hidden',
      // Border for subtle contrast in different themes
      borderWidth: 1,
      borderColor: theme.border,
      // Shadows
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    image: {
      width: '100%',
      height: 200,
    },
    textContainer: {
      padding: 12,
    },
    authorName: {
      fontSize: 18,
      fontWeight: '600',
    },
    dimensions: {
      fontSize: 12,
      opacity: 0.6,
      marginTop: 4,
    },
  });
 
 