import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Shield, Users, UserCircle2, HeartHandshake } from 'lucide-react-native';
import { useApp } from '../../src/context/AppContext';
import { COLORS, RADIUS, SPACING } from '../../src/constants/theme';
import { Role } from '../../src/types';

export default function LoginScreen() {
  const { loginAsRole } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleDemoLogin = (role: Role) => {
    loginAsRole(role);
    router.replace(role === 'parent' ? '/(parent)' : '/(staff)');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.iconCircle}>
          <HeartHandshake size={42} color={COLORS.primary} />
        </View>
        <Text style={styles.title}>Tagesstättenmanager</Text>
        <Text style={styles.slogan}>Gemeinsam. Informiert. Verbunden.</Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>Prototyp mit fiktiven Demo-Daten</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>E-Mail (Demo)</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="name@beispiel.de"
            autoCapitalize="none"
          />
          <Text style={styles.label}>Passwort (Demo)</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
          />
          <TouchableOpacity style={styles.primaryBtn} onPress={() => handleDemoLogin('parent')}>
            <Text style={styles.primaryBtnText}>Anmelden</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Schnellstart: Demo-Zugänge</Text>

        <TouchableOpacity style={styles.demoBtn} onPress={() => handleDemoLogin('parent')}>
          <UserCircle2 size={22} color={COLORS.primary} />
          <View style={styles.demoTextWrap}>
            <Text style={styles.demoTitle}>Eltern-Demo</Text>
            <Text style={styles.demoSub}>Krankmeldung, Abholzeit, Mitteilungen</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.demoBtn} onPress={() => handleDemoLogin('staff')}>
          <Users size={22} color={COLORS.primary} />
          <View style={styles.demoTextWrap}>
            <Text style={styles.demoTitle}>Mitarbeiter-Demo</Text>
            <Text style={styles.demoSub}>Gruppe M7, Anwesenheiten, Postfach</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.demoBtn} onPress={() => handleDemoLogin('group_lead')}>
          <Users size={22} color={COLORS.darkBlue} />
          <View style={styles.demoTextWrap}>
            <Text style={styles.demoTitle}>Gruppenleitungs-Demo</Text>
            <Text style={styles.demoSub}>Erweiterte Gruppenverwaltung</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.demoBtn} onPress={() => handleDemoLogin('admin')}>
          <Shield size={22} color={COLORS.darkBlue} />
          <View style={styles.demoTextWrap}>
            <Text style={styles.demoTitle}>Leitungs-Demo</Text>
            <Text style={styles.demoSub}>Alle Gruppen, Verwaltung & Übersicht</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SPACING.lg, alignItems: 'center' },
  iconCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: COLORS.iceBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
  },
  title: { fontSize: 26, fontWeight: '700', color: COLORS.darkBlue },
  slogan: { fontSize: 14, color: COLORS.textSecondary, marginTop: 4 },
  badge: {
    backgroundColor: '#FFF4E5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  badgeText: { color: '#9A6700', fontSize: 12, fontWeight: '600' },
  card: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: { fontSize: 13, fontWeight: '600', color: COLORS.darkBlue, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryBtnText: { color: COLORS.white, fontWeight: '700', fontSize: 16 },
  sectionTitle: {
    alignSelf: 'flex-start',
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.darkBlue,
    marginBottom: 10,
  },
  demoBtn: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 14,
    borderRadius: RADIUS.md,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 12,
  },
  demoTextWrap: { flex: 1 },
  demoTitle: { fontSize: 15, fontWeight: '700', color: COLORS.darkBlue },
  demoSub: { fontSize: 12, color: COLORS.textSecondary },
});
