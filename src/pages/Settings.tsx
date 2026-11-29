import React from 'react';
import { Download } from 'lucide-react';
import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { Contact } from '../types';

const accents = ['#38bdf8', '#2dd4a7', '#a855f7', '#f43f5e', '#f59e0b'];

export const Settings: React.FC = () => {
  const { contacts, theme, accent, language, setTheme, setAccent } = useAppStore();
  const t = useTranslation(language);

  const exportToJson = () => {
    const blob = new Blob([JSON.stringify(contacts, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'meshlink-contacts.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportToVcf = () => {
    const vcards = contacts
      .map((c) =>
        [
          'BEGIN:VCARD',
          'VERSION:3.0',
          `FN:${c.name}`,
          `TEL;TYPE=CELL:${c.phone}`,
          c.email ? `EMAIL:${c.email}` : '',
          c.birthday ? `BDAY:${c.birthday}` : '',
          c.notes ? `NOTE:${c.notes}` : '',
          'END:VCARD'
        ]
          .filter(Boolean)
          .join('\n')
      )
      .join('\n');

    const blob = new Blob([vcards], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'meshlink-contacts.vcf';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page settings-stack">
      <h2>{t('settings')}</h2>

      <div className="setting-card">
        <label>{t('theme')}</label>
        <div className="filter-tabs">
          <button
            className={`tab ${theme === 'dark' ? 'active' : ''}`}
            onClick={() => setTheme('dark')}
          >
            {t('dark')}
          </button>
          <button
            className={`tab ${theme === 'light' ? 'active' : ''}`}
            onClick={() => setTheme('light')}
          >
            {t('light')}
          </button>
        </div>
      </div>

      <div className="setting-card">
        <label>{t('accent')}</label>
        <div className="accent-row">
          {accents.map((color) => (
            <button
              key={color}
              className={`swatch ${accent === color ? 'selected' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => setAccent(color)}
            />
          ))}
        </div>
      </div>

      <div className="setting-card">
        <label>{t('language')}</label>
        <LanguageSwitcher />
      </div>

      <div className="setting-card">
        <label>Export</label>
        <div className="filter-tabs">
          <button className="btn-secondary" onClick={exportToVcf}>
            <Download size={16} /> {t('exportVcf')}
          </button>
          <button className="btn-secondary" onClick={exportToJson}>
            <Download size={16} /> {t('exportJson')}
          </button>
        </div>
      </div>
    </div>
  );
};
