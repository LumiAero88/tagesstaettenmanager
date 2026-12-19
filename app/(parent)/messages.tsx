import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useApp } from '../../src/context/AppContext';
import { COLORS, RADIUS, SPACING } from '../../src/constants/theme';

export default function ParentMessagesScreen() {
  const { data, sendMessage } = useApp();
  const [text, setText] = useState('');
  const thread = data.threads[0];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Digitales Mitteilungsheft</Text>
        <Text style={styles.sub}>Gruppe M7 – direkte Kommunikation ohne private E-Mails</Text>

        {data.messages.map((m) => (
          <View key={m.id} style={[styles.bubble, m.senderRole === 'parent' ? styles.myBubble : styles.otherBubble]}>
            <Text style={styles.sender}>{m.senderName}</Text>
            <Text style={styles.msgText}>{m.text}</Text>
            <Text style={styles.time}>{m.timestamp}</Text>
          </View>
        ))}

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Nachricht an Gruppe M7 schreiben..."
          />
          <TouchableOpacity
            style={styles.sendBtn}
            onPress={() => {
              if (thread && text.trim()) {
                sendMessage(thread.id, text);
                setText('');
              }
            }}
          >
            <Text style={styles.sendText}>Senden</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SPACING.md },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.darkBlue },
  sub: { fontSize: 13, color: COLORS.textSecondary, marginBottom: 16 },
  bubble: { padding: 12, borderRadius: RADIUS.md, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  myBubble: { backgroundColor: COLORS.iceBlue, alignSelf: 'flex-end', maxWidth: '85%' },
  otherBubble: { backgroundColor: COLORS.white, alignSelf: 'flex-start', maxWidth: '85%' },
  sender: { fontSize: 12, fontWeight: '700', color: COLORS.primary, marginBottom: 2 },
  msgText: { fontSize: 14, color: COLORS.darkBlue },
  time: { fontSize: 11, color: COLORS.textSecondary, marginTop: 4 },
  inputRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  input: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sendBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 16, justifyContent: 'center', borderRadius: RADIUS.sm },
  sendText: { color: COLORS.white, fontWeight: '700' },
});
