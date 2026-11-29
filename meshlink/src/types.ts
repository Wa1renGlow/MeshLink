export type ContactGroup = 'family' | 'friends' | 'work';

export type LanguageCode = 'ru' | 'kk' | 'en' | 'es' | 'de' | 'tr' | 'fr';

export interface Contact {
  id: string;
  name: string;
  phone: string;
  email?: string;
  group: ContactGroup;
  birthday?: string;
  notes?: string;
  connectedIds: string[];
  favorite?: boolean;
}
