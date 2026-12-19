import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../../src/context/AppContext';
import { COLORS, RADIUS, SPACING } from '../../src/constants/theme';

export default function StaffCalendarScreen() {
  const { data } = useApp();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Kalender (inkl. interne Termine)</Text>
        {data.events.map((ev) => (
          <View key={ev.id} style={styles.card}>
            <Text style={[styles.cat, ev.isInternal && { color: COLORS.warning }]}>
              {ev.category} {ev.isInternal ? '(Intern)' : ''}
            </Text>
            <Text style={styles.evTitle}>{ev.title}</Text>
            <Text style={styles.evMeta}>{ev.date} • {ev.time} • {ev.location}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SPACING.md },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.darkBlue, marginBottom: 12 },
  card: { backgroundColor: COLORS.white, padding: 14, borderRadius: RADIUS.lg, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  cat: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  evTitle: { fontSize: 16, fontWeight: '700', color: COLORS.darkBlue, marginTop: 2 },
  evMeta: { fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
});
