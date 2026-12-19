import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../../src/context/AppContext';
import { COLORS, RADIUS, SPACING } from '../../src/constants/theme';
import { TODAY } from '../../src/data/seedData';

export default function ParentMoreScreen() {
  const { addAbsence, addPickupChange, logout, resetDemo } = useApp();
  const router = useRouter();
  const [note, setNote] = useState('');
  const [pickupTime, setPickupTime] = useState('14:30');

  const submitSickNote = () => {
    addAbsence({
      childId: 'c-1',
      groupId: 'g-m7',
      guardianId: 'u-parent-1',
      startDate: TODAY,
      endDate: TODAY,
      type: 'Krank',
      note: note || 'Meldung über App',
    });
    setNote('');
    Alert.alert('Gespeichert', 'Die Krankmeldung wurde an Gruppe M7 übermittelt.');
  };

  const submitPickup = () => {
    addPickupChange({
      childId: 'c-1',
      groupId: 'g-m7',
      guardianId: 'u-parent-1',
      date: TODAY,
      newTime: pickupTime,
      changeType: 'Kind wird früher abgeholt',
      note: 'Geändert über App',
    });
    Alert.alert('Gespeichert', `Neue Abholzeit (${pickupTime}) wurde gemeldet.`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Mehr & Aktionen</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Krankmeldung senden (Mia)</Text>
          <TextInput style={styles.input} value={note} onChangeText={setNote} placeholder="Kurze Nachricht (optional)" />
          <TouchableOpacity style={styles.btn} onPress={submitSickNote}>
            <Text style={styles.btnText}>Krankmeldung absenden</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Abholzeit ändern (Mia)</Text>
          <TextInput style={styles.input} value={pickupTime} onChangeText={setPickupTime} placeholder="z. B. 14:30" />
          <TouchableOpacity style={styles.btn} onPress={submitPickup}>
            <Text style={styles.btnText}>Abholzeit mitteilen</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => {
            logout();
            router.replace('/(auth)/login');
          }}
        >
          <Text style={styles.secondaryText}>Abmelden / Rolle wechseln</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryBtn, { borderColor: COLORS.error }]}
          onPress={async () => {
            await resetDemo();
            Alert.alert('Zurückgesetzt', 'Alle Demo-Daten wurden wiederhergestellt.');
          }}
        >
          <Text style={[styles.secondaryText, { color: COLORS.error }]}>Demo-Daten zurücksetzen</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SPACING.md },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.darkBlue, marginBottom: 12 },
  card: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: COLORS.darkBlue, marginBottom: 8 },
  input: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 10,
  },
  btn: { backgroundColor: COLORS.primary, paddingVertical: 12, borderRadius: RADIUS.md, alignItems: 'center' },
  btnText: { color: COLORS.white, fontWeight: '700' },
  secondaryBtn: {
    backgroundColor: COLORS.white,
    paddingVertical: 14,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 10,
  },
  secondaryText: { color: COLORS.darkBlue, fontWeight: '700' },
});
