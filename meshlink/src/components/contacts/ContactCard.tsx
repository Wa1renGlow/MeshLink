import React from 'react';
import { Phone, Mail, Edit2, Trash2 } from 'lucide-react';
import { Contact } from '../../types';
import { Avatar } from '../ui/Avatar';

interface ContactCardProps {
  contact: Contact;
  groupLabel: string;
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
}

export const ContactCard: React.FC<ContactCardProps> = ({
  contact,
  groupLabel,
  onEdit,
  onDelete
}) => {
  return (
    <div className="contact-card">
      <div className="contact-top">
        <Avatar name={contact.name} group={contact.group} />
        <div className="contact-info">
          <h4>{contact.name}</h4>
          <span className={`badge badge-${contact.group}`}>{groupLabel}</span>
        </div>
        <div className="contact-actions">
          <button className="icon-btn" onClick={() => onEdit(contact)}>
            <Edit2 size={16} />
          </button>
          <button className="icon-btn danger" onClick={() => onDelete(contact.id)}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <div className="contact-details">
        <div>
          <Phone size={14} /> {contact.phone}
        </div>
        {contact.email && (
          <div>
            <Mail size={14} /> {contact.email}
          </div>
        )}
      </div>
    </div>
  );
};
