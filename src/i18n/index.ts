import { LanguageCode } from '../types';
import ru from './locales/ru.json';
import kk from './locales/kk.json';
import en from './locales/en.json';
import es from './locales/es.json';
import de from './locales/de.json';
import tr from './locales/tr.json';
import fr from './locales/fr.json';

const translations: Record<LanguageCode, Record<string, string>> = {
  ru,
  kk,
  en,
  es,
  de,
  tr,
  fr
};

export function useTranslation(lang: LanguageCode) {
  return (key: string) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };
}
