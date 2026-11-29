import React from 'react';
import { LanguageCode } from '../types';

interface FlagProps {
  lang: LanguageCode;
}

export const Flag: React.FC<FlagProps> = ({ lang }) => {
  const flags: Record<LanguageCode, string> = {
    ru: '🇷🇺',
    kk: '🇰🇿',
    en: '🇬🇧',
    es: '🇪🇸',
    de: '🇩🇪',
    tr: '🇹🇷',
    fr: '🇫🇷'
  };
  return <span style={{ fontSize: '1.1rem' }}>{flags[lang] || '🌐'}</span>;
};
