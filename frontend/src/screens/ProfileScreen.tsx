import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>내 정보</Text>

      <View style={styles.row}>
        <Text style={styles.label}>학년</Text>
        <Text style={styles.value}>3학년</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>학과</Text>
        <Text style={styles.value}>컴퓨터공학부</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>학번</Text>
        <Text style={styles.value}>21700000</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>재학 상태</Text>
        <Text style={styles.value}>재학</Text>
      </View>

      <Text style={styles.note}>※ 수정 폼은 추후 구성</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  heading: { fontSize: 20, fontWeight: 'bold', marginBottom: 24 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#eee' },
  label: { fontSize: 15, color: '#666' },
  value: { fontSize: 15 },
  note: { fontSize: 12, color: '#aaa', marginTop: 24 },
});
