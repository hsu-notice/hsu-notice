import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

export default function OnboardingScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>온보딩</Text>
      <Text style={styles.desc}>학년 · 학과 · 학번 · 관심 태그 입력 화면</Text>
      <Button title="시작하기 (피드로)" onPress={() => navigation.replace('Feed')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 12 },
  desc: { fontSize: 14, color: '#666', marginBottom: 32, textAlign: 'center' },
});
