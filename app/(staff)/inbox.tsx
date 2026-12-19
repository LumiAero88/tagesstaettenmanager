import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useApp } from '../../src/context/AppContext';
import { COLORS, RADIUS, SPACING } from '../../src/constants/theme';

export default function StaffInboxScreen() {
  const { data, sendMessage } = useApp();
  const [reply, setReply] = useState('');
  const thread = data.threads[0];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Gruppen-Postfach (M7)</Text>
        {data.messages.map((m) => (
          <View key={m.id} style={styles.msgCard}>
            <Text style={styles.sender}>{m.senderName}</Text>
            <Text style={styles.text}>{m.text}</Text>
            <Text style={styles.time}>{m.timestamp}</Text>
          </View>
        ))}
        <View style={styles.row}>
          <TextInput style={styles.input} value={reply} onChangeText={setReply} placeholder="Antwort schreiben..." />
          <TouchableOpacity
            style={styles.btn}
            onPress={() => {
              if (thread && reply.trim()) {
                sendMessage(thread.id, reply);
                setReply('');
              }
            }}
          >
            <Text style={styles.btnText}>Senden</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SPACING.md },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.darkBlue, marginBottom: 12 },
  msgCard: { backgroundColor: COLORS.white, padding: 12, borderRadius: RADIUS.md, marginBottom: 8, borderWidth: 1, borderColor: COLORS.border },
  sender: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  text: { fontSize: 14, color: COLORS.darkBlue, marginTop: 2 },
  time: { fontSize: 11, color: COLORS.textSecondary, marginTop: 4 },
  row: { flexDirection: 'row', gap: 8, marginTop: 10 },
  input: { flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.sm, paddingHorizontal: 12, borderWidth: 1, borderColor: COLORS.border },
  btn: { backgroundColor: COLORS.primary, paddingHorizontal: 16, paddingVertical: 12, borderRadius: RADIUS.sm },
  btnText: { color: COLORS.white, fontWeight: '700' },
});
