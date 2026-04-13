import React, { useRef, useState } from 'react';
import {
  SectionList,
  View,
  Text,
  StyleSheet,
  RefreshControl,
  Button,
} from 'react-native';

type ItemType = {
  id: string;
  name: string;
};

type SectionType = {
  title: string;
  data: ItemType[];
};

export default function SectionListMasterDemo() {
  const sectionRef = useRef<SectionList<ItemType, SectionType> | null>(null);

  const [refreshing, setRefreshing] = useState(false);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);

  const sections: SectionType[] = [
    { title: 'A', data: [{ id: 'A1', name: 'Alice' }, { id: 'A2', name: 'Arnold' }] },
    { title: 'B', data: [{ id: 'B1', name: 'Bob' }, { id: 'B2', name: 'Bella' }] },
    { title: 'C', data: [{ id: 'C1', name: 'Chris' }, { id: 'C2', name: 'Cathy' }] },
    { title: 'D', data: [{ id: 'D1', name: 'David' }, { id: 'D2', name: 'Diana' }] },
    { title: 'E', data: [{ id: 'E1', name: 'Emma' }, { id: 'E2', name: 'Ethan' }] },
    { title: 'F', data: [{ id: 'F1', name: 'Frank' }, { id: 'F2', name: 'Fiona' }] },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  // 🔥 Scroll + Highlight
  const goToSection = (index: number, title: string) => {
    setSelectedSection(title);

    sectionRef.current?.scrollToLocation({
      sectionIndex: index,
      itemIndex: 0,
      animated: true,
      viewPosition: 0,
      viewOffset: 60,
    });

    // remove highlight after 2 sec (optional UX)
    setTimeout(() => {
      setSelectedSection(null);
    }, 2000);
  };

  const renderItem = ({ item }: { item: ItemType }) => (
    <View style={styles.item}>
      <Text>{item.name}</Text>
    </View>
  );

  return (
    <>
      {/* 🔥 Buttons */}
      <Button title="Go to Section E" onPress={() => goToSection(4, 'E')} />

      <SectionList
        ref={sectionRef}
        sections={sections}
        renderItem={renderItem}

        keyExtractor={(item) => item.id}

        // 🔥 Highlight Section Header
        renderSectionHeader={({ section }) => (
          <View
            style={[
              styles.header,
              selectedSection === section.title && styles.highlightHeader,
            ]}
          >
            <Text style={styles.headerText}>{section.title}</Text>
          </View>
        )}

        // Basic props
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }

        stickySectionHeadersEnabled
        showsVerticalScrollIndicator={false}
      />
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#2196f3',
    padding: 10,
  },
  highlightHeader: {
    backgroundColor: '#ff9800', // 🔥 highlight color
  },
  headerText: {
    color: 'white',
    fontSize: 16,
  },
  item: {
    padding: 15,
    backgroundColor: '#f5f5f5',
  },
});