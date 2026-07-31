import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Linking, StyleSheet } from 'react-native';
import { fetchNoticeDetail, NoticeDetail } from '../api';

export default function NoticeDetailScreen({ route }: any) {
  const { id } = route.params;
  const [detail, setDetail] = useState<NoticeDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNoticeDetail(id)
      .then(setDetail)
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <ActivityIndicator style={{ marginTop: 40 }} />;
  if (!detail) return <Text style={styles.error}>공지를 불러오지 못했습니다.</Text>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{detail.title}</Text>

      {detail.body ? (
        <Text style={styles.body}>{detail.body}</Text>
      ) : (
        <Text style={styles.noBody}>본문이 이미지로 되어 있어요. 첨부파일을 확인해주세요.</Text>
      )}

      {detail.attachments.length > 0 && (
        <View style={styles.attachBox}>
          <Text style={styles.attachHeader}>첨부파일</Text>
          {detail.attachments.map((a, i) => (
            <TouchableOpacity key={i} onPress={() => Linking.openURL(a.url)}>
              <Text style={styles.attachLink}>📎 {a.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* 원문 보기 */}
      <TouchableOpacity style={styles.originBtn} onPress={() => Linking.openURL(detail.url)}>
        <Text style={styles.originText}>학교 홈페이지에서 원문 보기</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  body: { fontSize: 15, lineHeight: 24, color: '#222' },
  noBody: { fontSize: 14, color: '#888', marginVertical: 20 },
  attachBox: { marginTop: 24, padding: 14, backgroundColor: '#f5f7ff', borderRadius: 8 },
  attachHeader: { fontSize: 14, fontWeight: 'bold', marginBottom: 8 },
  attachLink: { fontSize: 14, color: '#3a5fcd', paddingVertical: 6 },
  originBtn: { marginTop: 24, marginBottom: 40, padding: 14, backgroundColor: '#e0e6ff', borderRadius: 8, alignItems: 'center' },
  originText: { fontSize: 14 },
  error: { textAlign: 'center', marginTop: 40, color: '#888' },
});