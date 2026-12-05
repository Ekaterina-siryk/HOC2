import { memo, useMemo, type ComponentType } from 'react';
import type { WithAuthorizationProps } from '../types';
import { AccessDenied } from '../components/AccessDenied';

/**
 * Компонент высшего порядка (HOC) для ограничения доступа по ролям пользователя.
 *
 * @param WrappedComponent - Защищаемый React-компонент
 * @param allowedRoles - Массив ролей, которым разрешён доступ
 * @param FallbackComponent - Опциональный компонент-заглушка при отказе в доступе
 */
export function withAuthorization<P extends object>(
  WrappedComponent: ComponentType<P>,
  allowedRoles: string[],
  FallbackComponent: ComponentType = AccessDenied
) {
  type EnhancedProps = P & WithAuthorizationProps;

  const WithAuthorizationComponent = (props: EnhancedProps) => {
    const { currentUser } = props;

    const hasAccess = useMemo(() => {
      if (!currentUser || !Array.isArray(currentUser.roles)) {
        return false;
      }

      return currentUser.roles.some((role) => allowedRoles.includes(role));
    }, [currentUser]);

    if (!hasAccess) {
      return <FallbackComponent />;
    }

    return <WrappedComponent {...props} />;
  };

  const wrappedName =
    WrappedComponent.displayName || WrappedComponent.name || 'Component';
  WithAuthorizationComponent.displayName = `withAuthorization(${wrappedName})`;

  return memo(WithAuthorizationComponent);
}
