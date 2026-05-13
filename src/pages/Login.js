import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ClinicNavbar from '../components/ClinicNavbar';
import { ROLE, setLoggedIn } from '../utils/auth';
import './Login.css';


function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedRole, setSelectedRole] = useState(ROLE.patient);


  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.email || !formData.password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور.');
      return;
    }

    setIsLoading(true);
    setError('');

    window.setTimeout(() => {
      setIsLoading(false);

      // تسجيل دخول تجريبي (بدون backend)
      setLoggedIn({ role: selectedRole });

      if (selectedRole === ROLE.patient) navigate('/dashboard');
      else if (selectedRole === ROLE.doctor) navigate('/doctor-dashboard');
      else navigate('/admin-dashboard');
    }, 900);
  };

  return (
    <div className="page-shell auth-page">
      <ClinicNavbar />

      <main className="auth-main">
        <section className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-5">
              <div className="auth-card">
                <div className="auth-heading">
                  <span className="eyebrow">أهلاً بعودتك</span>
                  <h1>تسجيل الدخول إلى حسابك</h1>
                  <p>تابع مواعيدك الطبية واطّلع على تفاصيل زياراتك القادمة بسهولة.</p>
                </div>

                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="email">
                      البريد الإلكتروني
                    </label>
                    <input
                      className="form-control"
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="أدخل بريدك الإلكتروني"
                      autoComplete="email"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label" htmlFor="password">
                      كلمة المرور
                    </label>
                    <div className="input-group">
                      <input
                        className="form-control"
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="أدخل كلمة المرور"
                        autoComplete="current-password"
                      />
                      <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClick={() => setShowPassword((current) => !current)}
                      >
                        {showPassword ? 'إخفاء' : 'إظهار'}
                      </button>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <label className="form-label m-0">اختر نوع الدخول</label>
                      <span className="text-muted small">يعتمد التوجيه على دورك</span>
                    </div>

                    <div className="row g-3">
                      {[
                        { role: ROLE.patient, title: 'مريض', subtitle: 'لوحة المريض', icon: '👤', border: 'border-primary' },
                        { role: ROLE.doctor, title: 'طبيب', subtitle: 'لوحة الطبيب', icon: '🩺', border: 'border-info' },
                        { role: ROLE.admin, title: 'أدمن', subtitle: 'لوحة الإدارة', icon: '🛡️', border: 'border-danger' },
                      ].map((item) => {
                        const active = selectedRole === item.role;
                        return (
                          <div className="col-12" key={item.role}>
                            <button
                              type="button"
                              className={`w-100 text-start btn auth-role-card ${active ? 'active' : ''}`}
                              onClick={() => setSelectedRole(item.role)}
                            >
                              <span className={`auth-role-ico ${item.border} ${active ? 'active' : ''}`}>{item.icon}</span>
                              <span className="auth-role-copy">
                                <strong>{item.title}</strong>
                                <small className="d-block text-muted">{item.subtitle}</small>
                              </span>
                              <span className="auth-role-check">{active ? '✓' : ''}</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <button className="btn btn-primary w-100 auth-submit" type="submit" disabled={isLoading}>
                    {isLoading ? 'جارٍ تسجيل الدخول...' : 'تسجيل الدخول'}
                  </button>
                </form>


                <p className="auth-switch">
                  ليس لديك حساب؟ <Link to="/register">إنشاء حساب جديد</Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Login;
