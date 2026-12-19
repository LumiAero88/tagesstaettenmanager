export type Role = 'parent' | 'staff' | 'group_lead' | 'admin';

export type AttendanceStatus =
  | 'erwartet'
  | 'anwesend'
  | 'krank'
  | 'abgemeldet'
  | 'frueher_abgeholt'
  | 'nach_hause_gefahren'
  | 'noch_nicht_eingetroffen';

export type AbsenceType = 'Krank' | 'Arzttermin' | 'Private Gründe' | 'Sonstiges';

export type PickupChangeType =
  | 'Kind wird früher abgeholt'
  | 'Kind wird später abgeholt'
  | 'Kind wird von den Eltern abgeholt'
  | 'Kind fährt mit dem regulären Fahrdienst'
  | 'Fahrdienst wird für diesen Tag nicht benötigt'
  | 'Sonstige Änderung';

export type HolidayStatus = 'Eingereicht' | 'Bestätigt' | 'Abgelehnt' | 'Zurückgezogen';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  groupIds: string[];
  childIds?: string[];
}

export interface Group {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  color: string;
  leadId?: string;
}

export interface Child {
  id: string;
  firstName: string;
  lastName: string;
  groupId: string;
  guardianIds: string[];
}

export interface Attendance {
  id: string;
  childId: string;
  groupId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  updatedBy: string;
  updatedAt: string;
}

export interface AbsenceReport {
  id: string;
  childId: string;
  groupId: string;
  guardianId: string;
  startDate: string;
  endDate: string;
  type: AbsenceType;
  note?: string;
  status: 'Aktiv' | 'Zurückgezogen';
  createdAt: string;
}

export interface PickupChange {
  id: string;
  childId: string;
  groupId: string;
  guardianId: string;
  date: string;
  newTime?: string;
  changeType: PickupChangeType;
  note?: string;
  acknowledged: boolean;
  createdAt: string;
}

export interface Message {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  senderRole: Role;
  text: string;
  timestamp: string;
  isRead: boolean;
}

export interface MessageThread {
  id: string;
  groupId: string;
  childId?: string;
  subject: string;
  isInternal: boolean;
  participantIds: string[];
  updatedAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  date: string;
  priority: 'normal' | 'wichtig';
  targetAudience: 'all_parents' | 'group_parents' | 'all_staff' | 'group_staff';
  groupId?: string;
  requiresReceipt: boolean;
  attachmentName?: string;
}

export interface ReadReceipt {
  announcementId: string;
  userId: string;
  readAt: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category:
    | 'Elternabend'
    | 'Ausflug'
    | 'Sommerfest'
    | 'Einweihung'
    | 'Fotoausstellung'
    | 'Ferienbetreuung'
    | 'Schließtag'
    | 'Teamsitzung'
    | 'Fortbildung';
  isInternal: boolean;
  groupId?: string;
}

export interface HolidayCarePeriod {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  deadline: string;
  availableDays: string[];
}

export interface HolidayCareRegistration {
  id: string;
  periodId: string;
  childId: string;
  groupId: string;
  guardianId: string;
  selectedDays: string[];
  status: HolidayStatus;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  targetRole: Role | 'all';
  groupId?: string;
  createdAt: string;
  isRead: boolean;
}

export interface AppStateData {
  users: User[];
  groups: Group[];
  children: Child[];
  attendance: Attendance[];
  absences: AbsenceReport[];
  pickupChanges: PickupChange[];
  threads: MessageThread[];
  messages: Message[];
  announcements: Announcement[];
  readReceipts: ReadReceipt[];
  events: EventItem[];
  holidayPeriods: HolidayCarePeriod[];
  holidayRegistrations: HolidayCareRegistration[];
  notifications: NotificationItem[];
}
