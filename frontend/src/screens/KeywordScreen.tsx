import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { COLORS } from '../theme';

export default function KeywordScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [keywords, setKeywords] = useState<string[]>(['현장실습', '장학금', '취업']);
  const [input, setInput] = useState('');

  const addKeyword = () => {
    const kw = input.trim();
    if (kw && !keywords.includes(kw)) {
      setKeywords([...keywords, kw]);
      setInput('');
    }
  };

  const removeKeyword = (kw: string) => {
    setKeywords(keywords.filter((k) => k !== kw));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.heading}>관심 키워드</Text>
        <TouchableOpacity style={styles.editBtn} onPress={() => setIsEditing(!isEditing)}>
          <Text style={styles.editBtnText}>{isEditing ? '완료' : '수정'}</Text>
        </TouchableOpacity>
      </View>

      {/* 수정 모드: 입력 폼 */}
      {isEditing && (
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="키워드 입력 (예: 반도체)"
            onSubmitEditing={addKeyword}
          />
          <TouchableOpacity style={styles.addBtn} onPress={addKeyword}>
            <Text style={styles.addBtnText}>추가</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* 키워드 목록 */}
      {keywords.map((kw) => (
        <View key={kw} style={styles.chip}>
          <Text style={styles.chipText}># {kw}</Text>
          {isEditing && (
            <TouchableOpacity onPress={() => removeKeyword(kw)}>
              <Text style={styles.removeText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}

      {isEditing && <Text style={styles.hint}>수정 모드: 키워드를 추가하거나 ✕로 삭제하세요.</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  heading: { fontSize: 20, fontWeight: 'bold' },
  editBtn: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: COLORS.primaryLight, borderRadius: 8 },
  editBtnText: { color: COLORS.primary, fontWeight: '600' },
  inputRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  input: { flex: 1, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 12, fontSize: 15 },
  addBtn: { paddingHorizontal: 18, justifyContent: 'center', backgroundColor: COLORS.primary, borderRadius: 8 },
  addBtnText: { color: COLORS.white, fontWeight: '600' },
  chip: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, backgroundColor: COLORS.primarySoft, borderRadius: 8, marginBottom: 10 },
  chipText: { fontSize: 15, color: COLORS.text },
  removeText: { fontSize: 16, color: COLORS.danger, paddingHorizontal: 6 },
  hint: { fontSize: 12, color: COLORS.textMuted, marginTop: 12 },
});