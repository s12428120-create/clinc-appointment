import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { getRoleOrNull, isLoggedIn } from '../utils/auth';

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

function ClinicNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const logged = isLoggedIn();
  const role = getRoleOrNull();

  const links = useMemo(() => {
    if (!logged || !role) return [];
    return buildRoleLinks(role);
  }, [logged, role]);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  const toggleMenu = useCallback(() => {
    setIsOpen((current) => !current);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav className="navbar navbar-expand-lg clinic-navbar">
      <div className="container">
        <Link className="navbar-brand clinic-brand" to="/" onClick={closeMenu}>
          <span className="brand-mark">+</span>
          <span className="brand-copy">
            <span className="brand-name">عيادتي</span>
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

            <li className="nav-item d-none d-lg-block">
              <span className="nav-support">
                {logged ? `مرحبًا، ${role}` : 'مساعدة المرضى على مدار الساعة'}
              </span>
            </li>

            <li className="nav-item">
              <Link
                className="btn btn-primary nav-cta"
                to={logged ? '/login' : '/register'}
                onClick={closeMenu}
              >
                {logged ? 'تسجيل الدخول' : 'إنشاء حساب'}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default memo(ClinicNavbar);

