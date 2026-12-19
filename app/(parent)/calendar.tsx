import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../../src/context/AppContext';
import { COLORS, RADIUS, SPACING } from '../../src/constants/theme';

export default function ParentCalendarScreen() {
  const { data } = useApp();
  const publicEvents = data.events.filter((e) => !e.isInternal);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Termine & Veranstaltungen</Text>
        {publicEvents.map((ev) => (
          <View key={ev.id} style={styles.card}>
            <Text style={styles.cat}>{ev.category}</Text>
            <Text style={styles.evTitle}>{ev.title}</Text>
            <Text style={styles.evMeta}>{ev.date} • {ev.time} • {ev.location}</Text>
            <Text style={styles.evDesc}>{ev.description}</Text>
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
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cat: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  evTitle: { fontSize: 17, fontWeight: '700', color: COLORS.darkBlue, marginTop: 2 },
  evMeta: { fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  evDesc: { fontSize: 14, color: COLORS.darkBlue, marginTop: 6 },
});
