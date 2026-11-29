import React from 'react';
import { useAppStore } from '../store';
import { LanguageCode } from '../types';
import { Flag } from './Flag';

const languages: { code: LanguageCode; label: string }[] = [
  { code: 'ru', label: 'Русский' },
  { code: 'kk', label: 'Қазақша' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'de', label: 'Deutsch' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'fr', label: 'Français' }
];

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useAppStore();

  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value as LanguageCode)}
      style={{ padding: '8px 12px', borderRadius: '10px', background: 'var(--bg)', color: 'var(--text)', border: '1px solid var(--border)' }}
    >
      {languages.map((l) => (
        <option key={l.code} value={l.code}>
          {l.label}
        </option>
      ))}
    </select>
  );
};
