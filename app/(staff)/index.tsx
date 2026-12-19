import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../../src/context/AppContext';
import { COLORS, RADIUS, SPACING } from '../../src/constants/theme';

export default function StaffHomeScreen() {
  const { currentUser, data } = useApp();

  const presentCount = data.attendance.filter((a) => a.status === 'anwesend').length;
  const absentCount = data.attendance.filter((a) => a.status === 'krank' || a.status === 'abgemeldet').length;
  const pickupCount = data.pickupChanges.filter((p) => !p.acknowledged).length;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.role}>
          {currentUser?.role === 'admin' ? 'Leitungsbereich' : currentUser?.role === 'group_lead' ? 'Gruppenleitung' : 'Mitarbeiterbereich'}
        </Text>
        <Text style={styles.title}>Hallo, {currentUser?.name.replace(' (Demo)', '')}!</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{presentCount}</Text>
            <Text style={styles.statLabel}>Anwesend</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNum, { color: COLORS.error }]}>{absentCount}</Text>
            <Text style={styles.statLabel}>Abwesend</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNum, { color: COLORS.warning }]}>{pickupCount}</Text>
            <Text style={styles.statLabel}>Abholzeit</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Aktuelle Krankmeldungen ({data.absences.length})</Text>
          {data.absences.length === 0 ? (
            <Text style={styles.sub}>Keine offenen Meldungen.</Text>
          ) : (
            data.absences.map((abs) => {
              const child = data.children.find((c) => c.id === abs.childId);
              return (
                <Text key={abs.id} style={styles.item}>
                  • {child?.firstName} {child?.lastName}: {abs.type} ({abs.startDate})
                </Text>
              );
            })
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Änderungen Abholzeit / Fahrdienst</Text>
          {data.pickupChanges.map((pk) => {
            const child = data.children.find((c) => c.id === pk.childId);
            return (
              <Text key={pk.id} style={styles.item}>
                • {child?.firstName}: {pk.changeType} {pk.newTime ? `(${pk.newTime} Uhr)` : ''}
              </Text>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SPACING.md },
  role: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.darkBlue, marginBottom: 16 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 14,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statNum: { fontSize: 24, fontWeight: '800', color: COLORS.success },
  statLabel: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  card: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: COLORS.darkBlue, marginBottom: 8 },
  sub: { fontSize: 13, color: COLORS.textSecondary },
  item: { fontSize: 14, color: COLORS.darkBlue, marginBottom: 4 },
});
