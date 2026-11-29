import React from 'react';
import { Contact } from '../../types';

interface MeshGraphProps {
  contacts: Contact[];
}

const groupFill: Record<string, string> = {
  family: '#f43f5e',
  friends: '#10b981',
  work: '#a855f7'
};

export const MeshGraph: React.FC<MeshGraphProps> = ({ contacts }) => {
  const cx = 300;
  const cy = 200;
  const radius = 135;

  const nodes = contacts.map((c, idx) => {
    const angle = (2 * Math.PI * idx) / Math.max(contacts.length, 1) - Math.PI / 2;
    return {
      ...c,
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle)
    };
  });

  return (
    <div className="mesh-container">
      <svg viewBox="0 0 600 400" className="mesh-svg">
        {nodes.map((node) =>
          node.connectedIds.map((targetId) => {
            const target = nodes.find((n) => n.id === targetId);
            if (!target || node.id > target.id) return null;
            return (
              <line
                key={`${node.id}-${target.id}`}
                x1={node.x}
                y1={node.y}
                x2={target.x}
                y2={target.y}
                stroke="var(--accent)"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
            );
          })
        )}
        {nodes.map((node) => (
          <g key={node.id}>
            <circle
              cx={node.x}
              cy={node.y}
              r="22"
              fill={groupFill[node.group]}
              fillOpacity="0.2"
              stroke={groupFill[node.group]}
              strokeWidth="2.5"
            />
            <circle cx={node.x} cy={node.y} r="6" fill={groupFill[node.group]} />
            <text
              x={node.x}
              y={node.y + 36}
              textAnchor="middle"
              fill="currentColor"
              fontSize="12"
            >
              {node.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};
