import React from 'react';
import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import { Users, Share2, Cake } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { contacts, language } = useAppStore();
  const t = useTranslation(language);

  const familyCount = contacts.filter((c) => c.group === 'family').length;
  const friendsCount = contacts.filter((c) => c.group === 'friends').length;
  const workCount = contacts.filter((c) => c.group === 'work').length;

  return (
    <div className="page settings-stack">
      <h2>{t('dashboard')}</h2>
      <div className="contact-grid">
        <div className="contact-card">
          <div className="contact-top">
            <Users size={24} color="var(--accent)" />
            <div className="contact-info">
              <h4>{t('contacts')}</h4>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{contacts.length}</p>
            </div>
          </div>
        </div>
        <div className="contact-card">
          <div className="contact-top">
            <Share2 size={24} color="#10b981" />
            <div className="contact-info">
              <h4>{t('family')} / {t('friends')} / {t('work')}</h4>
              <p style={{ fontSize: '1rem' }}>{familyCount} / {friendsCount} / {workCount}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
