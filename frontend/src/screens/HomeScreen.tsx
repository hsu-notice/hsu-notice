import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { DUMMY_ANALYZED } from '../dummyData';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>나에게 해당할 수 있는 공지</Text>

      <FlatList
        data={DUMMY_ANALYZED}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.summary}>{item.summary}</Text>
            <Text style={styles.reason}>{item.reason}</Text>
            {/* 아직 작동 안 함 */}
            <TouchableOpacity style={styles.moveBtn} onPress={() => {}}>
              <Text style={styles.moveBtnText}>공지로 이동</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  card: { padding: 16, backgroundColor: '#f5f5f5', borderRadius: 8, marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  summary: { fontSize: 14, color: '#444', marginBottom: 6 },
  reason: { fontSize: 12, color: '#3a5fcd', marginBottom: 10 },
  moveBtn: { backgroundColor: '#cdd9ff', padding: 10, borderRadius: 6, alignItems: 'center' },
  moveBtnText: { fontSize: 14 },
});
