import { useMemo, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { clearAuth, getRoleOrNull, isLoggedIn } from '../../utils/auth';

const navLinkClass = ({ isActive }) =>
  `nav-link clinic-nav-link${isActive ? ' active' : ''}`;

function buildRoleLinks(role) {
  switch (role) {
    case 'مريض':
      return [
        { label: 'لوحة المريض', path: '/dashboard', key: 'patient-dashboard' },
        { label: 'حجز موعد', path: '/book-appointment', key: 'patient-book' },
        { label: 'مواعيدي', path: '/appointments', key: 'patient-appointments' },
      ];
    case 'طبيب':
      return [
        { label: 'لوحة الطبيب', path: '/doctor-dashboard', key: 'doctor-dashboard' },
        { label: 'مواعيد اليوم', path: '/doctor-dashboard', key: 'doctor-today' },
      ];
    case 'أدمن':
      return [
        { label: 'لوحة الإدارة', path: '/admin-dashboard', key: 'admin-dashboard' },
        { label: 'إدارة الأطباء', path: '/admin-management', key: 'admin-doctors' },
        { label: 'إدارة الأوقات', path: '/admin-management', key: 'admin-slots' },
      ];
    default:
      return [];
  }
}

function AuthTopNav() {
  const [isOpen, setIsOpen] = useState(false);

  const logged = isLoggedIn();
  const role = getRoleOrNull();

  const links = useMemo(() => {
    if (!logged || !role) return [];
    return buildRoleLinks(role);
  }, [logged, role]);

  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen((v) => !v);

  const handleLogout = () => {
    clearAuth();
    closeMenu();
    window.location.href = '/login';
  };

  return (
    <nav className="navbar navbar-expand-lg clinic-navbar">
      <div className="container">
        <Link className="navbar-brand clinic-brand" to="/" onClick={closeMenu}>
          <span className="brand-mark">+</span>
          <span className="brand-copy">
            <span className="brand-name">عيادتنا</span>
            <span className="brand-label">مواعيد طبية بثقة</span>
          </span>
        </Link>

        <button
          className="navbar-toggler clinic-toggler"
          type="button"
          aria-controls="clinicNavbar"
          aria-expanded={isOpen}
          aria-label="فتح قائمة التنقل"
          onClick={toggleMenu}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className={`collapse navbar-collapse${isOpen ? ' show' : ''}`} id="clinicNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center clinic-nav-menu">
            {links.map((item) => (
              <li className="nav-item" key={item.key}>
                <NavLink className={navLinkClass} to={item.path} onClick={closeMenu}>
                  {item.label}
                </NavLink>
              </li>
            ))}

            {logged && (
              <li className="nav-item d-none d-lg-block">
                <span className="nav-support">مرحباً، {role}</span>
              </li>
            )}

            {logged ? (
              <li className="nav-item">
                <button className="btn btn-outline-danger nav-cta" type="button" onClick={handleLogout}>
                  تسجيل الخروج
                </button>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="btn btn-primary nav-cta" to="/login" onClick={closeMenu}>
                    تسجيل الدخول
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-primary nav-cta" to="/register" onClick={closeMenu}>
                    إنشاء حساب
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default AuthTopNav;

