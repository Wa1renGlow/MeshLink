import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import { Contact, ContactGroup } from '../types';
import { ContactCard } from '../components/contacts/ContactCard';
import { ContactForm } from '../components/contacts/ContactForm';
import { Modal } from '../components/ui/Modal';

export const Contacts: React.FC = () => {
  const { contacts, language, addContact, updateContact, deleteContact } = useAppStore();
  const t = useTranslation(language);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | ContactGroup>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Contact | null>(null);

  const filtered = contacts.filter((c) => {
    const matchesGroup = filter === 'all' || c.group === filter;
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search);
    return matchesGroup && matchesSearch;
  });

  const openAdd = () => {
    setEditing(null);
    setIsModalOpen(true);
  };

  const openEdit = (contact: Contact) => {
    setEditing(contact);
    setIsModalOpen(true);
  };

  const handleSave = (form: Omit<Contact, 'id'>) => {
    if (editing) {
      updateContact(editing.id, form);
    } else {
      addContact(form);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="page">
      <div className="toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder={t('search')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="btn-primary" onClick={openAdd}>
          <Plus size={18} />
          <span>{t('addContact')}</span>
        </button>
      </div>

      <div className="filter-tabs">
        {(['all', 'family', 'friends', 'work'] as const).map((g) => (
          <button
            key={g}
            className={`tab ${filter === g ? 'active' : ''}`}
            onClick={() => setFilter(g)}
          >
            {t(g)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">{t('noContacts')}</div>
      ) : (
        <div className="contact-grid">
          {filtered.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              groupLabel={t(contact.group)}
              onEdit={openEdit}
              onDelete={deleteContact}
            />
          ))}
        </div>
      )}

      {isModalOpen && (
        <Modal
          title={editing ? editing.name : t('addContact')}
          onClose={() => setIsModalOpen(false)}
        >
          <ContactForm
            initialData={editing}
            onSave={handleSave}
            onCancel={() => setIsModalOpen(false)}
            t={t}
          />
        </Modal>
      )}
    </div>
  );
};
