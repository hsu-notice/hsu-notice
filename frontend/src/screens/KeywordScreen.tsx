import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { DUMMY_KEYWORDS } from '../dummyData';

export default function KeywordScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>관심 키워드</Text>

      <FlatList
        data={DUMMY_KEYWORDS}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <View style={styles.chip}>
            <Text style={styles.chipText}># {item}</Text>
          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  heading: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  chip: { padding: 14, backgroundColor: '#f0f3ff', borderRadius: 8, marginBottom: 10 },
  chipText: { fontSize: 15 },
  note: { fontSize: 12, color: '#aaa', marginTop: 16 },
});
