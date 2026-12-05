import { type FC } from 'react';

export const AccessDenied: FC = () => {
  return (
    <div
      style={{
        padding: '16px 20px',
        borderRadius: '8px',
        backgroundColor: '#fff1f0',
        border: '1px solid #ffa39e',
        color: '#cf1322',
        fontWeight: 500,
      }}
    >
      У вас нет прав для просмотра этого раздела.
    </div>
  );
};
