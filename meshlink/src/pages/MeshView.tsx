import React from 'react';
import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import { MeshGraph } from '../components/mesh/MeshGraph';

export const MeshView: React.FC = () => {
  const { contacts, language } = useAppStore();
  const t = useTranslation(language);

  return (
    <div className="page">
      <h2>{t('meshView')}</h2>
      <MeshGraph contacts={contacts} />
    </div>
  );
};
