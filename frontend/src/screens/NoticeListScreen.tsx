import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { DUMMY_NOTICES } from '../dummyData';

export default function NoticeListScreen() {
  const [onlyMine, setOnlyMine] = useState(false);

  const data = onlyMine ? DUMMY_NOTICES.filter((n) => n.forMe) : DUMMY_NOTICES;

  return (
    <View style={styles.container}>
      {/* 상단 토글 */}
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleBtn, !onlyMine && styles.toggleActive]}
          onPress={() => setOnlyMine(false)}
        >
          <Text>전체 공지</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleBtn, onlyMine && styles.toggleActive]}
          onPress={() => setOnlyMine(true)}
        >
          <Text>내 공지</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDate}>{item.date}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  toggleRow: { flexDirection: 'row', marginBottom: 16, gap: 8 },
  toggleBtn: { flex: 1, padding: 10, borderRadius: 8, backgroundColor: '#eee', alignItems: 'center' },
  toggleActive: { backgroundColor: '#cdd9ff' },
  card: { padding: 16, backgroundColor: '#f5f5f5', borderRadius: 8, marginBottom: 10 },
  cardTitle: { fontSize: 16, marginBottom: 4 },
  cardDate: { fontSize: 12, color: '#888' },
});
