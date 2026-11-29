import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Contact, LanguageCode } from '../types';

interface AppState {
  contacts: Contact[];
  theme: 'dark' | 'light';
  accent: string;
  language: LanguageCode;
  addContact: (contact: Omit<Contact, 'id'>) => void;
  updateContact: (id: string, contact: Partial<Contact>) => void;
  deleteContact: (id: string) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  setAccent: (accent: string) => void;
  setLanguage: (lang: LanguageCode) => void;
}

const initialContacts: Contact[] = [
  {
    id: '1',
    name: 'Айгерим Сапарова',
    phone: '+7 701 555 0101',
    email: 'aigerim@example.kz',
    group: 'family',
    birthday: '1994-05-14',
    notes: 'Сестра, живёт в Алматы',
    connectedIds: ['2', '3'],
    favorite: true
  },
  {
    id: '2',
    name: 'Дмитрий Волков',
    phone: '+7 707 555 0202',
    email: 'd.volkov@tech.io',
    group: 'work',
    birthday: '1990-11-28',
    notes: 'Тимлид фронтенд-команды',
    connectedIds: ['1', '3']
  },
  {
    id: '3',
    name: 'Тимур Алиев',
    phone: '+7 777 555 0303',
    email: 'timur@friends.kz',
    group: 'friends',
    birthday: '1995-08-03',
    notes: 'Познакомились на хакатоне',
    connectedIds: ['1', '2']
  }
];

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      contacts: initialContacts,
      theme: 'dark',
      accent: '#38bdf8',
      language: 'ru',
      addContact: (contact) =>
        set((state) => ({
          contacts: [
            ...state.contacts,
            { ...contact, id: crypto.randomUUID() }
          ]
        })),
      updateContact: (id, updated) =>
        set((state) => ({
          contacts: state.contacts.map((c) =>
            c.id === id ? { ...c, ...updated } : c
          )
        })),
      deleteContact: (id) =>
        set((state) => ({
          contacts: state.contacts
            .filter((c) => c.id !== id)
            .map((c) => ({
              ...c,
              connectedIds: c.connectedIds.filter((cid) => cid !== id)
            }))
        })),
      setTheme: (theme) => set({ theme }),
      setAccent: (accent) => set({ accent }),
      setLanguage: (language) => set({ language })
    }),
    { name: 'meshlink-storage' }
  )
);
