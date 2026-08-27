import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, StyleSheet } from 'react-native';
import { saveUserProfile, USER_ID } from '../api';
import { COLORS } from '../theme';

const GRADES = ['1', '2', '3', '4'];
const ENROLLMENTS = ['재학', '휴학'];
const ALL_TAGS = ['장학금', '취업', '현장실습', '해외', '창업', '학사', '비교과', '시설'];

export default function ProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [grade, setGrade] = useState('3');
  const [department, setDepartment] = useState('컴퓨터공학부');
  const [studentId, setStudentId] = useState('');
  const [enrollment, setEnrollment] = useState('재학');
  const [tags, setTags] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const toggleTag = (tag: string) => {
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const onSave = async () => {
    setSaving(true);
    try {
      await saveUserProfile({
        id: USER_ID, grade, department, student_id: studentId, enrollment, interest_tags: tags,
      });
      setIsEditing(false);
    } catch (e) {
      Alert.alert('저장 실패', '다시 시도해주세요.');
    } finally {
      setSaving(false);
    }
  };

  // ── 보기 모드 ──
  if (!isEditing) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.heading}>내 정보</Text>
          <TouchableOpacity style={styles.editBtn} onPress={() => setIsEditing(true)}>
            <Text style={styles.editBtnText}>수정</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoRow}><Text style={styles.label}>학년</Text><Text style={styles.value}>{grade}학년</Text></View>
        <View style={styles.infoRow}><Text style={styles.label}>학과 / 트랙</Text><Text style={styles.value}>{department}</Text></View>
        <View style={styles.infoRow}><Text style={styles.label}>학번</Text><Text style={styles.value}>{studentId || '-'}</Text></View>
        <View style={styles.infoRow}><Text style={styles.label}>재학 상태</Text><Text style={styles.value}>{enrollment}</Text></View>

        <Text style={styles.label}>관심 태그</Text>
        <View style={styles.tagWrap}>
          {tags.length ? tags.map((t) => (
            <View key={t} style={styles.chipActive}><Text style={styles.chipActiveText}>{t}</Text></View>
          )) : <Text style={styles.value}>없음</Text>}
        </View>
      </ScrollView>
    );
  }

  // ── 수정 모드 ──
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>내 정보 수정</Text>

      <Text style={styles.label}>학년</Text>
      <View style={styles.row}>
        {GRADES.map((g) => (
          <TouchableOpacity key={g} style={[styles.chip, grade === g && styles.chipActive]} onPress={() => setGrade(g)}>
            <Text style={grade === g ? styles.chipActiveText : styles.chipText}>{g}학년</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>학과 / 트랙</Text>
      <TextInput style={styles.input} value={department} onChangeText={setDepartment} placeholder="예: 컴퓨터공학부" />

      <Text style={styles.label}>학번</Text>
      <TextInput style={styles.input} value={studentId} onChangeText={setStudentId} placeholder="예: 21700000" keyboardType="number-pad" />

      <Text style={styles.label}>재학 상태</Text>
      <View style={styles.row}>
        {ENROLLMENTS.map((e) => (
          <TouchableOpacity key={e} style={[styles.chip, enrollment === e && styles.chipActive]} onPress={() => setEnrollment(e)}>
            <Text style={enrollment === e ? styles.chipActiveText : styles.chipText}>{e}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>관심 태그</Text>
      <View style={styles.tagWrap}>
        {ALL_TAGS.map((tag) => (
          <TouchableOpacity key={tag} style={[styles.chip, tags.includes(tag) && styles.chipActive]} onPress={() => toggleTag(tag)}>
            <Text style={tags.includes(tag) ? styles.chipActiveText : styles.chipText}>{tags.includes(tag) ? '✓ ' : ''}{tag}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={[styles.saveBtn, saving && styles.saveBtnDisabled]} onPress={onSave} disabled={saving}>
        <Text style={styles.saveBtnText}>{saving ? '저장 중...' : '저장'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  heading: { fontSize: 20, fontWeight: 'bold' },
  editBtn: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: COLORS.primaryLight, borderRadius: 8 },
  editBtnText: { color: COLORS.primary, fontWeight: '600' },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#eee' },
  label: { fontSize: 14, color: COLORS.textSub, marginTop: 16, marginBottom: 8 },
  value: { fontSize: 15, color: COLORS.text },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 12, fontSize: 15 },
  row: { flexDirection: 'row', gap: 8 },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#eee' },
  chipText: { color: COLORS.textSub },
  chipActive: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: COLORS.primary },
  chipActiveText: { color: COLORS.white },
  saveBtn: { marginTop: 28, marginBottom: 40, padding: 16, backgroundColor: COLORS.primary, borderRadius: 8, alignItems: 'center' },
  saveBtnDisabled: { backgroundColor: '#aaa' },
  saveBtnText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
});