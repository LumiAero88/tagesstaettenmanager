import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useApp } from '../../src/context/AppContext';
import { COLORS, RADIUS, SPACING } from '../../src/constants/theme';
import { TODAY } from '../../src/data/seedData';

export default function StaffGroupsScreen() {
  const { data, updateAttendance } = useApp();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Gruppen & Anwesenheit</Text>
        {data.groups.map((g) => {
          const kids = data.children.filter((c) => c.groupId === g.id);
          return (
            <View key={g.id} style={[styles.card, { backgroundColor: g.color }]}>
              <Text style={styles.gName}>{g.name} – {g.description}</Text>
              {kids.map((k) => {
                const att = data.attendance.find((a) => a.childId === k.id && a.date === TODAY);
                return (
                  <View key={k.id} style={styles.kidRow}>
                    <Text style={styles.kidName}>{k.firstName} {k.lastName}</Text>
                    <TouchableOpacity
                      style={styles.statusBtn}
                      onPress={() => updateAttendance(k.id, g.id, att?.status === 'anwesend' ? 'erwartet' : 'anwesend')}
                    >
                      <Text style={styles.statusText}>{att?.status ?? 'erwartet'}</Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SPACING.md },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.darkBlue, marginBottom: 12 },
  card: { padding: 14, borderRadius: RADIUS.lg, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  gName: { fontSize: 16, fontWeight: '700', color: COLORS.darkBlue, marginBottom: 8 },
  kidRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  kidName: { fontSize: 14, color: COLORS.darkBlue },
  statusBtn: { backgroundColor: COLORS.white, paddingHorizontal: 10, paddingVertical: 4, borderRadius: RADIUS.full },
  statusText: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
});
