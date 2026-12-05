import { type FC } from 'react';
import type { WithAuthorizationProps } from '../types';
import { withAuthorization } from '../hoc/withAuthorization';

interface AdminPanelProps extends WithAuthorizationProps {
  title?: string;
}

const BaseAdminPanel: FC<AdminPanelProps> = ({
  title = 'Админская панель',
  currentUser,
}) => {
  return (
    <div
      style={{
        padding: '16px 20px',
        borderRadius: '8px',
        backgroundColor: '#f6ffed',
        border: '1px solid #b7eb8f',
        color: '#237804',
      }}
    >
      <h3 style={{ margin: '0 0 8px 0' }}>{title}</h3>
      <p style={{ margin: 0 }}>
        Доступ разрешён. Ваши роли: <strong>{currentUser?.roles.join(', ')}</strong>
      </p>
    </div>
  );
};

BaseAdminPanel.displayName = 'AdminPanel';

export const AdminPanelWithAuth = withAuthorization(BaseAdminPanel, ['admin']);
