import React from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../../src/context/AppContext';
import { COLORS, RADIUS, SPACING } from '../../src/constants/theme';

export default function StaffMoreScreen() {
  const { logout, resetDemo } = useApp();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Einstellungen & Profil</Text>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => {
            logout();
            router.replace('/(auth)/login');
          }}
        >
          <Text style={styles.btnText}>Abmelden / Rolle wechseln</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, { borderColor: COLORS.error }]}
          onPress={async () => {
            await resetDemo();
            Alert.alert('Zurückgesetzt', 'Demo-Daten wurden neu geladen.');
          }}
        >
          <Text style={[styles.btnText, { color: COLORS.error }]}>Demo-Daten zurücksetzen</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SPACING.md },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.darkBlue, marginBottom: 16 },
  btn: {
    backgroundColor: COLORS.white,
    paddingVertical: 14,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 10,
  },
  btnText: { fontSize: 15, fontWeight: '700', color: COLORS.darkBlue },
});
