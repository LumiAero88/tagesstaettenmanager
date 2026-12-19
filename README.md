# Tagesstättenmanager (Prototyp)

**Gemeinsam. Informiert. Verbunden.**

Ein funktionsfähiger, mobiler Prototyp für eine heilpädagogische Tagesstätte (HPT) in Deutschland – erstellt als privates Innovations- und Lernprojekt mit **React Native**, **Expo**, **TypeScript** und **Expo Router**.

> ⚠️ **Wichtiger Hinweis (Datenschutz & Demo-Status):**  
> Diese App ist ein **reiner Prototyp mit fiktiven Demo-Daten**. Sie ist **nicht** offiziell von der Lebenshilfe beauftragt, **nicht DSGVO-konform** und **nicht produktionsreif**. Vor einem echten Einsatz sind u. a. eine sichere serverseitige Authentifizierung, serverseitige Rollen- und Berechtigungsprüfungen, Verschlüsselung, ein Löschkonzept sowie eine Datenschutzfolgenabschätzung und Trägerfreigabe erforderlich.

## Features im Prototyp

- **4 Demo-Rollen** (Eltern, Mitarbeitende, Gruppenleitung, Tagesstättenleitung) mit rollenspezifischen Ansichten
- **Lokale Datenspeicherung (`AsyncStorage`)**: Änderungen in einer Rolle (z. B. Krankmeldung durch Eltern) sind nach dem Rollenwechsel sofort für Mitarbeitende sichtbar
- **Digitales Mitteilungsheft** (Kommunikation an die Gruppe statt an private E-Mails)
- **Krankmeldungen & Abwesenheiten**
- **Änderungen bei Abholzeit & Fahrdienst**
- **Anwesenheitsverwaltung** mit Status-Symbolen & Filtern
- **Kalender & Veranstaltungen** (inkl. Trennung zwischen Eltern- und internen Mitarbeiterterminen)
- **Ferientagesstätte** (Anmeldung & Verwaltung)
- **Dynamische Gruppenstruktur** (`G1`, `G7`, `G8`, `M6`, `M7`, `M8`, `B2` – im Quellcode nicht fest verdrahtet)
- **In-App-Benachrichtigungen** & **Demo-Daten zurücksetzen**

## Installation & Testen mit Expo Go

1. Repository klonen oder entpacken:
   ```bash
   cd tagesstaettenmanager
   ```
2. Pakete installieren:
   ```bash
   npm install
   ```
3. Entwicklungsserver starten:
   ```bash
   npx expo start
   ```
4. Den QR-Code mit der **Expo Go** App (Android / iOS) scannen.

## Projektstruktur

```text
tagesstaettenmanager/
├── app/                     # Expo Router Bildschirme & Navigation
│   ├── (auth)/              # Willkommens- & Demo-Login
│   ├── (parent)/            # Elternbereich (Start, Termine, Mitteilungen, Mehr)
│   └── (staff)/             # Mitarbeiter-/Leitungsbereich
├── src/
│   ├── constants/           # Farbpalette & Design-Tokens
│   ├── types/               # Alle TypeScript-Datenmodelle
│   ├── data/                # Fiktive Demo-Daten
│   ├── services/            # AsyncStorage-Datenbank & Hilfsfunktionen
│   └── context/             # Zentraler AppContext (State & Rollen)
├── assets/                  # App-Icon (Blau/Weiß SVG & PNG)
├── app.json
├── package.json
└── tsconfig.json
```

## Geplante Erweiterung (Backend)

Die Daten- und Serviceschicht in `src/services/storage.ts` ist sauber getrennt. Für eine produktive Version kann sie gegen eine REST-API (z. B. **Python mit FastAPI oder Django**) und eine zentrale Datenbank (z. B. PostgreSQL) ausgetauscht werden.
