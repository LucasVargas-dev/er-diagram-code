import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

const ERDiagram = () => {
  const [zoom, setZoom] = useState(1);

  const tables = [
    {
      name: 'person',
      x: 50,
      y: 50,
      fields: [
        { name: 'id', type: 'INT', key: 'PK' },
        { name: 'name', type: 'VARCHAR(45)' },
        { name: 'created_at', type: 'DATE' },
        { name: 'updated_at', type: 'DATE' },
        { name: 'deleted_at', type: 'DATE' }
      ]
    },
    {
      name: 'user',
      x: 300,
      y: 50,
      fields: [
        { name: 'id', type: 'CHAR(36)', key: 'PK' },
        { name: 'code', type: 'VARCHAR(45)' },
        { name: 'email', type: 'VARCHAR(255)' },
        { name: 'cpf', type: 'VARCHAR(20)' },
        { name: 'password', type: 'VARCHAR(255)' },
        { name: 'phone', type: 'VARCHAR(32)' },
        { name: 'avatarUrl', type: 'TEXT' },
        { name: 'created_at', type: 'DATETIME' },
        { name: 'updated_at', type: 'DATETIME' },
        { name: 'person_id', type: 'INT', key: 'FK' },
        { name: 'role_id', type: 'INT', key: 'FK' }
      ]
    },
    {
      name: 'clubs',
      x: 50,
      y: 400,
      fields: [
        { name: 'id', type: 'CHAR(36)', key: 'PK' },
        { name: 'created_by', type: 'CHAR(36)' },
        { name: 'name', type: 'VARCHAR(255)' },
        { name: 'slug', type: 'VARCHAR(255)' },
        { name: 'address', type: 'TEXT' },
        { name: 'phone', type: 'VARCHAR(32)' },
        { name: 'timezone', type: 'VARCHAR(64)' },
        { name: 'open_time', type: 'TIME' },
        { name: 'close_time', type: 'TIME' },
        { name: 'is_active', type: 'TINYINT(1)' },
        { name: 'created_at', type: 'DATETIME' },
        { name: 'updated_at', type: 'DATETIME' },
        { name: 'deleted_at', type: 'DATETIME' }
      ]
    },
    {
      name: 'courts',
      x: 450,
      y: 400,
      fields: [
        { name: 'id', type: 'CHAR(36)', key: 'PK' },
        { name: 'club_id', type: 'CHAR(36)', key: 'FK' },
        { name: 'name', type: 'VARCHAR(120)' },
        { name: 'court_type', type: 'VARCHAR(50)' },
        { name: 'default_slot_minutes', type: 'INT' },
        { name: 'is_active', type: 'TINYINT(1)' },
        { name: 'created_at', type: 'DATETIME' },
        { name: 'updated_at', type: 'DATETIME' },
        { name: 'deleted_at', type: 'DATETIME' }
      ]
    },
    {
      name: 'bookings',
      x: 750,
      y: 300,
      fields: [
        { name: 'id', type: 'CHAR(36)', key: 'PK' },
        { name: 'court_id', type: 'CHAR(36)', key: 'FK' },
        { name: 'user_id', type: 'CHAR(36)', key: 'FK' },
        { name: 'tournament_match_id', type: 'CHAR(36)', key: 'FK' },
        { name: 'type', type: 'ENUM', comment: 'regular/recurring/blockout/tournament' },
        { name: 'start_time', type: 'DATETIME' },
        { name: 'end_time', type: 'DATETIME' },
        { name: 'status', type: 'VARCHAR(20)' },
        { name: 'total_amount', type: 'DECIMAL(10,2)' },
        { name: 'recurring_pattern', type: 'JSON', comment: 'Para recorrências' },
        { name: 'recurring_end_date', type: 'DATE' },
        { name: 'blockout_reason', type: 'TEXT' },
        { name: 'notes', type: 'TEXT' },
        { name: 'created_at', type: 'DATETIME' },
        { name: 'updated_at', type: 'DATETIME' }
      ]
    },
    {
      name: 'pricing_rules',
      x: 450,
      y: 650,
      fields: [
        { name: 'id', type: 'CHAR(36)', key: 'PK' },
        { name: 'court_id', type: 'CHAR(36)', key: 'FK' },
        { name: 'club_id', type: 'CHAR(36)', key: 'FK' },
        { name: 'name', type: 'VARCHAR(100)' },
        { name: 'day_of_week', type: 'INT', comment: '0-6 ou null' },
        { name: 'start_time', type: 'TIME' },
        { name: 'end_time', type: 'TIME' },
        { name: 'price_per_hour', type: 'DECIMAL(10,2)' },
        { name: 'priority', type: 'INT' },
        { name: 'is_active', type: 'TINYINT(1)' },
        { name: 'created_at', type: 'DATETIME' }
      ]
    },
    {
      name: 'tournaments',
      x: 1100,
      y: 150,
      fields: [
        { name: 'id', type: 'CHAR(36)', key: 'PK' },
        { name: 'club_id', type: 'CHAR(36)', key: 'FK' },
        { name: 'name', type: 'VARCHAR(255)' },
        { name: 'tournament_type', type: 'VARCHAR(50)', comment: 'elimination/round_robin' },
        { name: 'start_date', type: 'DATE' },
        { name: 'end_date', type: 'DATE' },
        { name: 'match_duration', type: 'INT', comment: 'minutos' },
        { name: 'break_between_matches', type: 'INT', comment: 'minutos' },
        { name: 'status', type: 'VARCHAR(20)' },
        { name: 'created_at', type: 'DATETIME' },
        { name: 'updated_at', type: 'DATETIME' }
      ]
    },
    {
      name: 'tournament_matches',
      x: 1100,
      y: 450,
      fields: [
        { name: 'id', type: 'CHAR(36)', key: 'PK' },
        { name: 'tournament_id', type: 'CHAR(36)', key: 'FK' },
        { name: 'round', type: 'INT' },
        { name: 'match_number', type: 'INT' },
        { name: 'team1_id', type: 'CHAR(36)' },
        { name: 'team2_id', type: 'CHAR(36)' },
        { name: 'scheduled_time', type: 'DATETIME' },
        { name: 'court_id', type: 'CHAR(36)', key: 'FK' },
        { name: 'score', type: 'JSON' },
        { name: 'winner_id', type: 'CHAR(36)' },
        { name: 'status', type: 'VARCHAR(20)' },
        { name: 'created_at', type: 'DATETIME' }
      ]
    }
  ];

  const relationships = [
    { from: 'user', to: 'person', fromX: 300, fromY: 200, toX: 150, toY: 150, label: 'person_id' },
    { from: 'user', to: 'bookings', fromX: 450, fromY: 150, toX: 750, toY: 300, label: 'user_id' },
    { from: 'clubs', to: 'courts', fromX: 250, fromY: 500, toX: 450, toY: 500, label: 'club_id' },
    { from: 'courts', to: 'bookings', fromX: 650, fromY: 450, toX: 750, toY: 400, label: 'court_id' },
    { from: 'courts', to: 'pricing_rules', fromX: 550, fromY: 600, toX: 550, toY: 650, label: 'court_id' },
    { from: 'clubs', to: 'pricing_rules', fromX: 250, fromY: 600, toX: 450, toY: 700, label: 'club_id' },
    { from: 'clubs', to: 'tournaments', fromX: 250, fromY: 400, toX: 1100, toY: 200, label: 'club_id' },
    { from: 'tournaments', to: 'tournament_matches', fromX: 1200, fromY: 350, toX: 1200, toY: 450, label: 'tournament_id' },
    { from: 'courts', to: 'tournament_matches', fromX: 650, fromY: 500, toX: 1100, toY: 550, label: 'court_id' },
    { from: 'tournament_matches', to: 'bookings', fromX: 1000, fromY: 500, toX: 950, toY: 400, label: 'tournament_match_id' }
  ];

  const TableBox = ({ table }) => (
    <div 
      style={{ 
        position: 'absolute', 
        left: `${table.x}px`, 
        top: `${table.y}px`,
        border: '2px solid #4A90E2',
        borderRadius: '8px',
        backgroundColor: '#f8f9fa',
        minWidth: '220px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}
    >
      <div style={{ 
        backgroundColor: '#4A90E2', 
        color: 'white', 
        padding: '8px 12px',
        fontWeight: 'bold',
        borderRadius: '6px 6px 0 0'
      }}>
        {table.name}
      </div>
      <div style={{ padding: '8px' }}>
        {table.fields.map((field, idx) => (
          <div 
            key={idx} 
            style={{ 
              fontSize: '11px', 
              padding: '3px 6px',
              display: 'flex',
              gap: '8px',
              fontFamily: 'monospace',
              backgroundColor: field.key ? '#fff3cd' : 'transparent',
              borderRadius: '3px',
              marginBottom: '2px'
            }}
          >
            <span style={{ fontWeight: field.key ? 'bold' : 'normal', color: '#2c3e50' }}>
              {field.key && <span style={{ color: '#e74c3c', marginRight: '4px' }}>🔑</span>}
              {field.name}
            </span>
            <span style={{ color: '#7f8c8d', fontSize: '10px' }}>{field.type}</span>
            {field.comment && (
              <span style={{ color: '#27ae60', fontSize: '9px', fontStyle: 'italic' }}>
                // {field.comment}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ width: '100%', height: '100vh', backgroundColor: '#e8f4f8', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 1000, display: 'flex', gap: '8px' }}>
        <button 
          onClick={() => setZoom(z => Math.min(z + 0.1, 2))}
          style={{ padding: '8px 12px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer' }}
        >
          <ZoomIn size={16} />
        </button>
        <button 
          onClick={() => setZoom(z => Math.max(z - 0.1, 0.5))}
          style={{ padding: '8px 12px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer' }}
        >
          <ZoomOut size={16} />
        </button>
        <button 
          onClick={() => setZoom(1)}
          style={{ padding: '8px 12px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer' }}
        >
          <Maximize2 size={16} />
        </button>
      </div>
      
      <div style={{ 
        position: 'absolute',
        top: '10px',
        left: '10px',
        backgroundColor: 'white',
        padding: '12px',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        maxWidth: '300px',
        zIndex: 1000
      }}>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#2c3e50' }}>💡 Diagrama Simplificado</h3>
        <p style={{ fontSize: '11px', margin: '4px 0', color: '#555' }}>
          <strong>bookings.type:</strong>
        </p>
        <ul style={{ fontSize: '10px', margin: '4px 0', paddingLeft: '20px', color: '#666' }}>
          <li><code>regular</code> - Agendamento normal</li>
          <li><code>recurring</code> - Usa recurring_pattern</li>
          <li><code>blockout</code> - Usa blockout_reason</li>
          <li><code>tournament</code> - Vincula a tournament_match_id</li>
        </ul>
      </div>

      <div style={{ 
        transform: `scale(${zoom})`, 
        transformOrigin: 'top left',
        width: '1400px',
        height: '900px',
        position: 'relative'
      }}>
        <svg style={{ position: 'absolute', width: '100%', height: '100%', zIndex: 0 }}>
          {relationships.map((rel, idx) => (
            <g key={idx}>
              <line
                x1={rel.fromX}
                y1={rel.fromY}
                x2={rel.toX}
                y2={rel.toY}
                stroke="#95a5a6"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
              <text
                x={(rel.fromX + rel.toX) / 2}
                y={(rel.fromY + rel.toY) / 2}
                fill="#7f8c8d"
                fontSize="10"
                fontFamily="monospace"
                style={{ backgroundColor: 'white', padding: '2px' }}
              >
                {rel.label}
              </text>
            </g>
          ))}
        </svg>

        {tables.map((table, idx) => (
          <TableBox key={idx} table={table} />
        ))}
      </div>
    </div>
  );
};

export default ERDiagram;