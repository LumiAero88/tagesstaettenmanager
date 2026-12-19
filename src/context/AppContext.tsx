import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AbsenceReport,
  AppStateData,
  AttendanceStatus,
  HolidayCareRegistration,
  Message,
  NotificationItem,
  PickupChange,
  Role,
  User,
} from '../types';
import { INITIAL_DATA, TODAY } from '../data/seedData';
import { loadAppData, resetAppData, saveAppData } from '../services/storage';

interface AppContextType {
  data: AppStateData;
  currentUser: User | null;
  isLoading: boolean;
  loginAsRole: (role: Role) => void;
  logout: () => void;
  resetDemo: () => Promise<void>;
  addAbsence: (report: Omit<AbsenceReport, 'id' | 'status' | 'createdAt'>) => void;
  addPickupChange: (change: Omit<PickupChange, 'id' | 'acknowledged' | 'createdAt'>) => void;
  acknowledgePickup: (id: string) => void;
  updateAttendance: (childId: string, groupId: string, status: AttendanceStatus) => void;
  sendMessage: (threadId: string, text: string) => void;
  markNotificationRead: (id: string) => void;
  confirmAnnouncement: (announcementId: string) => void;
  addHolidayRegistration: (reg: Omit<HolidayCareRegistration, 'id' | 'status' | 'createdAt'>) => void;
  updateHolidayStatus: (id: string, status: HolidayCareRegistration['status']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppStateData>(INITIAL_DATA);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAppData().then((loaded) => {
      setData(loaded);
      setIsLoading(false);
    });
  }, []);

  const persist = (next: AppStateData) => {
    setData(next);
    saveAppData(next);
  };

  const loginAsRole = (role: Role) => {
    const user = data.users.find((u) => u.role === role) ?? data.users[0];
    setCurrentUser(user);
  };

  const logout = () => setCurrentUser(null);

  const resetDemo = async () => {
    const fresh = await resetAppData();
    setData(fresh);
  };

  const addNotification = (prev: AppStateData, title: string, body: string, targetRole: Role | 'all'): NotificationItem[] => {
    return [
      {
        id: `n-${Date.now()}`,
        title,
        body,
        targetRole,
        createdAt: 'Gerade eben',
        isRead: false,
      },
      ...prev.notifications,
    ];
  };

  const addAbsence: AppContextType['addAbsence'] = (report) => {
    const newReport: AbsenceReport = {
      ...report,
      id: `abs-${Date.now()}`,
      status: 'Aktiv',
      createdAt: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedAttendance = data.attendance.map((a) =>
      a.childId === report.childId && a.date === TODAY
        ? { ...a, status: (report.type === 'Krank' ? 'krank' : 'abgemeldet') as AttendanceStatus }
        : a
    );

    const child = data.children.find((c) => c.id === report.childId);
    persist({
      ...data,
      absences: [newReport, ...data.absences],
      attendance: updatedAttendance,
      notifications: addNotification(
        data,
        'Neue Krank-/Abwesenheitsmeldung',
        `${child?.firstName ?? 'Kind'} wurde als "${report.type}" gemeldet.`,
        'staff'
      ),
    });
  };

  const addPickupChange: AppContextType['addPickupChange'] = (change) => {
    const newChange: PickupChange = {
      ...change,
      id: `pk-${Date.now()}`,
      acknowledged: false,
      createdAt: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }),
    };
    const child = data.children.find((c) => c.id === change.childId);
    persist({
      ...data,
      pickupChanges: [newChange, ...data.pickupChanges],
      notifications: addNotification(
        data,
        'Änderung Abholzeit / Fahrdienst',
        `${child?.firstName ?? 'Kind'}: ${change.changeType}`,
        'staff'
      ),
    });
  };

  const acknowledgePickup = (id: string) => {
    persist({
      ...data,
      pickupChanges: data.pickupChanges.map((p) => (p.id === id ? { ...p, acknowledged: true } : p)),
    });
  };

  const updateAttendance = (childId: string, groupId: string, status: AttendanceStatus) => {
    const exists = data.attendance.find((a) => a.childId === childId && a.date === TODAY);
    const now = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    const attendance = exists
      ? data.attendance.map((a) =>
          a.id === exists.id ? { ...a, status, updatedAt: now, updatedBy: currentUser?.id ?? 'demo' } : a
        )
      : [
          ...data.attendance,
          { id: `att-${Date.now()}`, childId, groupId, date: TODAY, status, updatedAt: now, updatedBy: currentUser?.id ?? 'demo' },
        ];
    persist({ ...data, attendance });
  };

  const sendMessage = (threadId: string, text: string) => {
    if (!currentUser || !text.trim()) return;
    const msg: Message = {
      id: `msg-${Date.now()}`,
      threadId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      text: text.trim(),
      timestamp: 'Gerade eben',
      isRead: true,
    };
    persist({ ...data, messages: [...data.messages, msg] });
  };

  const markNotificationRead = (id: string) => {
    persist({
      ...data,
      notifications: data.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    });
  };

  const confirmAnnouncement = (announcementId: string) => {
    if (!currentUser) return;
    const already = data.readReceipts.some((r) => r.announcementId === announcementId && r.userId === currentUser.id);
    if (already) return;
    persist({
      ...data,
      readReceipts: [
        ...data.readReceipts,
        { announcementId, userId: currentUser.id, readAt: new Date().toLocaleDateString('de-DE') },
      ],
    });
  };

  const addHolidayRegistration: AppContextType['addHolidayRegistration'] = (reg) => {
    const newReg: HolidayCareRegistration = {
      ...reg,
      id: `hr-${Date.now()}`,
      status: 'Eingereicht',
      createdAt: TODAY,
    };
    persist({
      ...data,
      holidayRegistrations: [newReg, ...data.holidayRegistrations],
      notifications: addNotification(data, 'Ferientagesstätte', 'Neue Anmeldung eingereicht.', 'group_lead'),
    });
  };

  const updateHolidayStatus = (id: string, status: HolidayCareRegistration['status']) => {
    persist({
      ...data,
      holidayRegistrations: data.holidayRegistrations.map((r) => (r.id === id ? { ...r, status } : r)),
    });
  };

  return (
    <AppContext.Provider
      value={{
        data,
        currentUser,
        isLoading,
        loginAsRole,
        logout,
        resetDemo,
        addAbsence,
        addPickupChange,
        acknowledgePickup,
        updateAttendance,
        sendMessage,
        markNotificationRead,
        confirmAnnouncement,
        addHolidayRegistration,
        updateHolidayStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp muss innerhalb von AppProvider genutzt werden.');
  return ctx;
}
