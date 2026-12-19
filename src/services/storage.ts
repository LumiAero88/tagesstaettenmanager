import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppStateData } from '../types';
import { INITIAL_DATA } from '../data/seedData';

const STORAGE_KEY = '@tagesstaettenmanager_demo_v1';

/**
 * Lädt den aktuellen Zustand aus dem lokalen Speicher (AsyncStorage).
 * Hinweis: Für ein späteres Backend (z. B. FastAPI/Django) kann diese
 * Schicht durch echte API-Aufrufe ersetzt werden.
 */
export async function loadAppData(): Promise<AppStateData> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
      return INITIAL_DATA;
    }
    return JSON.parse(raw) as AppStateData;
  } catch (err) {
    console.warn('Fehler beim Laden aus AsyncStorage, nutze Demo-Daten:', err);
    return INITIAL_DATA;
  }
}

export async function saveAppData(data: AppStateData): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.warn('Fehler beim Speichern in AsyncStorage:', err);
  }
}

export async function resetAppData(): Promise<AppStateData> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
  return INITIAL_DATA;
}
