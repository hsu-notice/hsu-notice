import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

export default function SettingsScreen() {
  const [pushOn, setPushOn] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>설정</Text>

      <View style={styles.row}>
        <Text style={styles.label}>푸시 알림</Text>
        <Switch value={pushOn} onValueChange={setPushOn} />
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>버전</Text>
        <Text style={styles.value}>0.0.1</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  heading: { fontSize: 20, fontWeight: 'bold', marginBottom: 24 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#eee' },
  label: { fontSize: 15, color: '#666' },
  value: { fontSize: 15 },
  note: { fontSize: 12, color: '#aaa', marginTop: 24 },
});
