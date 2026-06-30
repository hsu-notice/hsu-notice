import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Feed'>;

// 백엔드 연동 전 임시 더미 데이터
const DUMMY_NOTICES = [
  { id: '1', title: 'SW중심대학사업단 하계 현장실습 모집' },
  { id: '2', title: '2026 여름계절학기 설강/폐강 강좌 공지' },
  { id: '3', title: '교내 정전 복구 완료 및 후속 조치 안내' },
];

export default function FeedScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>나의 공지</Text>
        <Button title="알림설정" onPress={() => navigation.navigate('NotificationSettings')} />
      </View>
      <FlatList
        data={DUMMY_NOTICES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('NoticeDetail', { noticeId: item.id })}
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 22, fontWeight: 'bold' },
  card: { padding: 16, backgroundColor: '#f2f2f2', borderRadius: 8, marginBottom: 10 },
  cardTitle: { fontSize: 16 },
});
