import React, { useState } from 'react';
import { Contact, ContactGroup } from '../../types';

interface ContactFormProps {
  initialData?: Contact | null;
  onSave: (data: Omit<Contact, 'id'>) => void;
  onCancel: () => void;
  t: (key: string) => string;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  initialData,
  onSave,
  onCancel,
  t
}) => {
  const [form, setForm] = useState({
    name: initialData?.name || '',
    phone: initialData?.phone || '',
    email: initialData?.email || '',
    group: (initialData?.group || 'friends') as ContactGroup,
    birthday: initialData?.birthday || '',
    notes: initialData?.notes || '',
    connectedIds: initialData?.connectedIds || []
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} className="form-stack">
      <input
        required
        placeholder={t('name')}
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        required
        placeholder={t('phone')}
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <input
        type="email"
        placeholder={t('email')}
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <select
        value={form.group}
        onChange={(e) => setForm({ ...form, group: e.target.value as ContactGroup })}
      >
        <option value="family">{t('family')}</option>
        <option value="friends">{t('friends')}</option>
        <option value="work">{t('work')}</option>
      </select>
      <input
        type="date"
        value={form.birthday}
        onChange={(e) => setForm({ ...form, birthday: e.target.value })}
      />
      <textarea
        placeholder={t('notes')}
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
      />
      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          {t('cancel')}
        </button>
        <button type="submit" className="btn-primary">
          {t('save')}
        </button>
      </div>
    </form>
  );
};
