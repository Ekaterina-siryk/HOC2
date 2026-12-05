import { useState, type FC, type CSSProperties } from 'react';
import type { CurrentUser } from './types';
import { AdminPanelWithAuth } from './components/AdminPanel';

const USERS: Record<string, CurrentUser | null> = {
  admin: { roles: ['admin', 'user'] },
  user: { roles: ['user'] },
  guest: null,
};

export const App: FC = () => {
  const [selectedRoleKey, setSelectedRoleKey] = useState<'admin' | 'user' | 'guest'>('user');
  const currentUser = USERS[selectedRoleKey];

  const getButtonStyle = (isActive: boolean): CSSProperties => ({
    padding: '10px 16px',
    borderRadius: '8px',
    backgroundColor: isActive ? '#000000' : '#262626',
    color: '#ffffff',
    border: isActive ? '2px solid #251ac4' : '1px solid #404040',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: isActive ? 600 : 400,
    transition: 'all 0.2s ease',
  });

  return (
    <div
      style={{
        padding: '32px',
        fontFamily: 'system-ui, sans-serif',
        maxWidth: '800px',
      }}
    >

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <button
          onClick={() => setSelectedRoleKey('admin')}
          style={getButtonStyle(selectedRoleKey === 'admin')}
        >
          Админ (roles: ['admin', 'user'])
        </button>

        <button
          onClick={() => setSelectedRoleKey('user')}
          style={getButtonStyle(selectedRoleKey === 'user')}
        >
          Пользователь (roles: ['user'])
        </button>

        <button
          onClick={() => setSelectedRoleKey('guest')}
          style={getButtonStyle(selectedRoleKey === 'guest')}
        >
          Не авторизован (null)
        </button>
      </div>

      <AdminPanelWithAuth
        currentUser={currentUser}
        title="Панель управления системой"
      />
    </div>
  );
};

export default App;

