import React from 'react';
import { ContactGroup } from '../../types';

interface AvatarProps {
  name: string;
  group: ContactGroup;
  size?: number;
}

const groupColors: Record<ContactGroup, string> = {
  family: '#f43f5e',
  friends: '#10b981',
  work: '#a855f7'
};

export const Avatar: React.FC<AvatarProps> = ({ name, group, size = 42 }) => {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className="avatar"
      style={{
        width: size,
        height: size,
        backgroundColor: `${groupColors[group]}22`,
        borderColor: groupColors[group],
        color: groupColors[group]
      }}
    >
      {initials || '?'}
    </div>
  );
};
