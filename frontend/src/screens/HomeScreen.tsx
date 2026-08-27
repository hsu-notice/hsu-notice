import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { fetchMyNotices, Notice } from '../api';

export default function HomeScreen() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyNotices()
      .then(setNotices)
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator style={{ marginTop: 40 }} />;
  const scoreColor = (score?: number) => {
    if (!score) return { backgroundColor: '#bbb' };
    if (score >= 80) return { backgroundColor: '#e74c3c' };   // 강력 추천 빨강
    if (score >= 60) return { backgroundColor: '#e67e22' };   // 추천 주황
    return { backgroundColor: '#f1c40f' };                    // 관련 노랑
  };
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>나에게 해당할 수 있는 공지</Text>
      <FlatList
        data={notices}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>맞춤 공지가 없습니다.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* 적합도 배지 */}
            <View style={styles.scoreRow}>
              <View style={[styles.scoreBadge, scoreColor(item.score)]}>
                <Text style={styles.scoreText}>{item.score}%</Text>
              </View>
              <Text style={styles.gradeText}>{item.grade}</Text>
            </View>

            <Text style={styles.cardTitle}>{item.title}</Text>

            {!!item.reason && (
              <Text style={styles.reasonText}>💡 {item.reason}</Text>
            )}

            <Text style={styles.summary}>{item.summary}</Text>
            <View style={styles.metaRow}>
              {item.tags.map((t) => (
                <Text key={t} style={styles.tag}># {t}</Text>
              ))}
            </View>
            {!!item.deadline && <Text style={styles.deadline}>마감: {item.deadline}</Text>}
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
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
  card: { padding: 16, backgroundColor: '#f5f5f5', borderRadius: 8, marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  summary: { fontSize: 14, color: '#444', marginBottom: 8 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 6 },
  tag: { fontSize: 12, color: '#3a5fcd' },
  deadline: { fontSize: 12, color: '#c0392b', marginBottom: 10 },
  moveBtn: { backgroundColor: '#cdd9ff', padding: 10, borderRadius: 6, alignItems: 'center' },
  moveBtnText: { fontSize: 14 },
  reasonBox: { backgroundColor: '#eef3ff', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 6, marginBottom: 8, alignSelf: 'flex-start' },
  reasonText: { fontSize: 12, color: '#3a5fcd' },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  scoreBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  scoreText: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  gradeText: { fontSize: 13, color: '#555', fontWeight: '600' },
  reasonText: { fontSize: 12, color: '#3a5fcd', marginBottom: 8 },
});
