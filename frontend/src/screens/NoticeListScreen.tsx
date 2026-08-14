import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { fetchNotices, Notice } from '../api';

export default function NoticeListScreen({ navigation }: any) {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const load = async (p: number) => {
    setLoading(true);
    try {
      const data = await fetchNotices(p);
      setNotices(data);
      setPage(p);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(1);
  }, []);

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={notices}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('NoticeDetail', { id: item.id })}
            >
              <View style={styles.cardTop}>
                            {item.pinned && <Text style={styles.pin}>📌</Text>}
                            {!!item.category && (
                              <View style={styles.badge}>
                                <Text style={styles.badgeText}>{item.category}</Text>
                              </View>
                            )}
                          </View>
              {!!item.category && <Text style={styles.category}>{item.category}</Text>}
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDate}>{item.writer} · {item.date}</Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={<Text style={styles.empty}>최근 3개월 공지가 없습니다.</Text>}
          ListFooterComponent={
            <View style={styles.pager}>
              <TouchableOpacity
                disabled={page <= 1}
                onPress={() => load(page - 1)}
                style={[styles.pageBtn, page <= 1 && styles.pageBtnDisabled]}
              >
                <Text>이전</Text>
              </TouchableOpacity>
              <Text style={styles.pageNum}>{page}</Text>
              <TouchableOpacity onPress={() => load(page + 1)} style={styles.pageBtn}>
                <Text>다음</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 16, backgroundColor: '#f5f5f5', borderRadius: 8, marginBottom: 10 },
  category: { fontSize: 12, color: '#3a5fcd', marginBottom: 4 },
  cardTitle: { fontSize: 16, marginBottom: 4 },
  cardDate: { fontSize: 12, color: '#888' },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
  pager: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 20, paddingVertical: 20 },
  pageBtn: { paddingHorizontal: 20, paddingVertical: 10, backgroundColor: '#e0e6ff', borderRadius: 8 },
  pageBtnDisabled: { backgroundColor: '#eee' },
  pageNum: { fontSize: 16, fontWeight: 'bold' },
  cardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 6, gap: 6 },
    pin: { fontSize: 13 },
    badge: { backgroundColor: '#e0e6ff', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
    badgeText: { fontSize: 11, color: '#3a5fcd' },
});