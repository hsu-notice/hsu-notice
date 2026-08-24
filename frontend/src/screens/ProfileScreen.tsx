import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, StyleSheet } from 'react-native';
import { saveUserProfile, USER_ID } from '../api';

const GRADES = ['1', '2', '3', '4'];
const ENROLLMENTS = ['재학', '휴학'];
const ALL_TAGS = ['장학금', '취업', '현장실습', '해외', '창업', '학사', '비교과', '시설'];

export default function ProfileScreen() {
  const [grade, setGrade] = useState('3');
  const [department, setDepartment] = useState('컴퓨터공학부');
  const [studentId, setStudentId] = useState('');
  const [enrollment, setEnrollment] = useState('재학');
  const [tags, setTags] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const toggleTag = (tag: string) => {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const onSave = async () => {
    setSaving(true);
    try {
      await saveUserProfile({
        id: USER_ID,
        grade,
        department,
        student_id: studentId,
        enrollment,
        interest_tags: tags,
      });
      Alert.alert('저장 완료', '프로필이 저장되었습니다.');
    } catch (e) {
      Alert.alert('저장 실패', '다시 시도해주세요.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>내 정보</Text>

      {/* 학년 */}
      <Text style={styles.label}>학년</Text>
      <View style={styles.row}>
        {GRADES.map((g) => (
          <TouchableOpacity
            key={g}
            style={[styles.chip, grade === g && styles.chipActive]}
            onPress={() => setGrade(g)}
          >
            <Text style={grade === g && styles.chipActiveText}>{g}학년</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 학과 */}
      <Text style={styles.label}>학과 / 트랙</Text>
      <TextInput
        style={styles.input}
        value={department}
        onChangeText={setDepartment}
        placeholder="예: 컴퓨터공학부"
      />

      {/* 학번 */}
      <Text style={styles.label}>학번</Text>
      <TextInput
        style={styles.input}
        value={studentId}
        onChangeText={setStudentId}
        placeholder="예: 21700000"
        keyboardType="number-pad"
      />

      {/* 재학 상태 */}
      <Text style={styles.label}>재학 상태</Text>
      <View style={styles.row}>
        {ENROLLMENTS.map((e) => (
          <TouchableOpacity
            key={e}
            style={[styles.chip, enrollment === e && styles.chipActive]}
            onPress={() => setEnrollment(e)}
          >
            <Text style={enrollment === e && styles.chipActiveText}>{e}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 관심 태그 */}
      <Text style={styles.label}>관심 태그</Text>
      <View style={styles.tagWrap}>
        {ALL_TAGS.map((tag) => (
          <TouchableOpacity
            key={tag}
            style={[styles.chip, tags.includes(tag) && styles.chipActive]}
            onPress={() => toggleTag(tag)}
          >
            <Text style={tags.includes(tag) && styles.chipActiveText}>
              {tags.includes(tag) ? '✓ ' : ''}{tag}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 저장 */}
      <TouchableOpacity
        style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
        onPress={onSave}
        disabled={saving}
      >
        <Text style={styles.saveBtnText}>{saving ? '저장 중...' : '저장'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 14, color: '#666', marginTop: 16, marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 15 },
  row: { flexDirection: 'row', gap: 8 },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#eee' },
  chipActive: { backgroundColor: '#3a5fcd' },
  chipActiveText: { color: '#fff' },
  saveBtn: { marginTop: 28, marginBottom: 40, padding: 16, backgroundColor: '#3a5fcd', borderRadius: 8, alignItems: 'center' },
  saveBtnDisabled: { backgroundColor: '#aaa' },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});