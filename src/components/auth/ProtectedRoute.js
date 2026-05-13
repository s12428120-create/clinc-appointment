import { Navigate } from 'react-router-dom';
import { getRoleOrNull, isLoggedIn } from '../../utils/auth';

function ProtectedRoute({ allowedRoles, children }) {
  const logged = isLoggedIn();
  const role = getRoleOrNull();

  if (!logged) {
    return <Navigate to="/login" replace />;
  }

  if (Array.isArray(allowedRoles) && allowedRoles.length > 0) {
    if (!role || !allowedRoles.includes(role)) {
      // تحويل غير المسموح له إلى صفحة تسجيل الدخول لتجنب كشف المسارات.
      return <Navigate to="/login" replace />;
    }
  }

  return children;
}

export default ProtectedRoute;

