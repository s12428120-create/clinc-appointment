const AUTH_STORAGE_KEYS = {
  isLoggedIn: 'clinic_auth_logged_in',
  role: 'clinic_auth_role',
};

export const ROLE = {
  patient: 'مريض',
  doctor: 'طبيب',
  admin: 'أدمن',
};

export function setLoggedIn({ role }) {
  localStorage.setItem(AUTH_STORAGE_KEYS.isLoggedIn, 'true');
  localStorage.setItem(AUTH_STORAGE_KEYS.role, role);
}

export function clearAuth() {
  localStorage.removeItem(AUTH_STORAGE_KEYS.isLoggedIn);
  localStorage.removeItem(AUTH_STORAGE_KEYS.role);
}

export function isLoggedIn() {
  return localStorage.getItem(AUTH_STORAGE_KEYS.isLoggedIn) === 'true';
}

export function getCurrentRole() {
  return localStorage.getItem(AUTH_STORAGE_KEYS.role);
}

export function getRoleOrNull() {
  const role = getCurrentRole();
  if (!role) return null;
  const allowed = Object.values(ROLE);
  return allowed.includes(role) ? role : null;
}

