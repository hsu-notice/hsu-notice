import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'NoticeDetail'>;

export default function NoticeDetailScreen({ route }: Props) {
  const { noticeId } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>공지 상세</Text>
      <Text style={styles.desc}>공지 ID: {noticeId}</Text>
      <Text style={styles.desc}>제목 · 본문 · 자격요건 · 마감일 표시 화면</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  desc: { fontSize: 14, color: '#666', marginBottom: 8, textAlign: 'center' },
});
