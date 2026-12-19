import { Redirect } from 'expo-router';
import { useApp } from '../src/context/AppContext';

export default function Index() {
  const { currentUser } = useApp();

  if (!currentUser) {
    return <Redirect href="/(auth)/login" />;
  }
  if (currentUser.role === 'parent') {
    return <Redirect href="/(parent)" />;
  }
  return <Redirect href="/(staff)" />;
}
