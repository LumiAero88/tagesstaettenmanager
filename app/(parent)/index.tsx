import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MessageSquare, Thermometer, Car, Calendar, Bell } from 'lucide-react-native';
import { useApp } from '../../src/context/AppContext';
import { COLORS, RADIUS, SPACING } from '../../src/constants/theme';

export default function ParentHomeScreen() {
  const { currentUser, data } = useApp();
  const router = useRouter();

  const unreadMessages = data.messages.filter((m) => !m.isRead && m.senderRole !== 'parent').length;
  const nextEvent = data.events.find((e) => !e.isInternal);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.roleLabel}>Elternbereich</Text>
            <Text style={styles.greeting}>Hallo, {currentUser?.name.replace(' (Demo)', '')}!</Text>
          </View>
          <Bell size={24} color={COLORS.darkBlue} />
        </View>

        <View style={styles.grid}>
          <TouchableOpacity style={styles.tile} onPress={() => router.push('/(parent)/messages')}>
            <MessageSquare size={26} color={COLORS.primary} />
            <Text style={styles.tileTitle}>Mitteilungen</Text>
            {unreadMessages > 0 && <Text style={styles.badge}>{unreadMessages} neu</Text>}
          </TouchableOpacity>
          <TouchableOpacity style={styles.tile} onPress={() => router.push('/(parent)/more')}>
            <Thermometer size={26} color={COLORS.primary} />
            <Text style={styles.tileTitle}>Krankmeldung</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tile} onPress={() => router.push('/(parent)/more')}>
            <Car size={26} color={COLORS.primary} />
            <Text style={styles.tileTitle}>Abholzeit & Fahrt</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tile} onPress={() => router.push('/(parent)/calendar')}>
            <Calendar size={26} color={COLORS.primary} />
            <Text style={styles.tileTitle}>Termine</Text>
          </TouchableOpacity>
        </View>

        {nextEvent && (
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Nächster Termin</Text>
            <Text style={styles.cardTitle}>{nextEvent.title}</Text>
            <Text style={styles.cardSub}>{nextEvent.date} • {nextEvent.time} • {nextEvent.location}</Text>
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Aktuelle Elternbriefe</Text>
          {data.announcements
            .filter((a) => a.targetAudience === 'all_parents' || a.targetAudience === 'group_parents')
            .map((ann) => (
              <View key={ann.id} style={styles.annRow}>
                <Text style={styles.cardTitle}>{ann.title}</Text>
                <Text style={styles.cardSub}>{ann.body}</Text>
              </View>
            ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SPACING.md },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.lg },
  roleLabel: { fontSize: 12, fontWeight: '600', color: COLORS.primary },
  greeting: { fontSize: 22, fontWeight: '700', color: COLORS.darkBlue },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: SPACING.md },
  tile: {
    width: '48%',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 8,
  },
  tileTitle: { fontSize: 15, fontWeight: '700', color: COLORS.darkBlue },
  badge: { fontSize: 12, fontWeight: '700', color: COLORS.error },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
  },
  cardLabel: { fontSize: 12, fontWeight: '700', color: COLORS.primary, marginBottom: 4 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: COLORS.darkBlue },
  cardSub: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  annRow: { marginTop: 6 },
});
