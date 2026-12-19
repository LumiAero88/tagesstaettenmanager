import { Tabs } from 'expo-router';
import { Home, Users, Calendar, Inbox, Menu } from 'lucide-react-native';
import { COLORS } from '../../src/constants/theme';

export default function StaffLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: { borderTopColor: COLORS.border, backgroundColor: COLORS.white },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Start', tabBarIcon: ({ color, size }) => <Home color={color} size={size} /> }} />
      <Tabs.Screen name="groups" options={{ title: 'Gruppen', tabBarIcon: ({ color, size }) => <Users color={color} size={size} /> }} />
      <Tabs.Screen name="calendar" options={{ title: 'Kalender', tabBarIcon: ({ color, size }) => <Calendar color={color} size={size} /> }} />
      <Tabs.Screen name="inbox" options={{ title: 'Postfach', tabBarIcon: ({ color, size }) => <Inbox color={color} size={size} /> }} />
      <Tabs.Screen name="more" options={{ title: 'Mehr', tabBarIcon: ({ color, size }) => <Menu color={color} size={size} /> }} />
    </Tabs>
  );
}
