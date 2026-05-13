import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ClinicNavbar from '../components/ClinicNavbar';

const initialValues = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

function validate(values) {
  const nextErrors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.firstName.trim()) {
    nextErrors.firstName = 'يرجى إدخال الاسم الأول.';
  }

  if (!values.lastName.trim()) {
    nextErrors.lastName = 'يرجى إدخال اسم العائلة.';
  }

  if (!values.email.trim()) {
    nextErrors.email = 'يرجى إدخال البريد الإلكتروني.';
  } else if (!emailPattern.test(values.email)) {
    nextErrors.email = 'يرجى إدخال بريد إلكتروني صحيح.';
  }

  if (!values.password) {
    nextErrors.password = 'يرجى إدخال كلمة المرور.';
  } else if (values.password.length < 8) {
    nextErrors.password = 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.';
  }

  if (!values.confirmPassword) {
    nextErrors.confirmPassword = 'يرجى تأكيد كلمة المرور.';
  } else if (values.confirmPassword !== values.password) {
    nextErrors.confirmPassword = 'كلمتا المرور غير متطابقتين.';
  }

  return nextErrors;
}

function Register() {
  const navigate = useNavigate();
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const errors = useMemo(() => validate(values), [values]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setSuccess('');
  };

  const handleBlur = (event) => {
    setTouched((current) => ({ ...current, [event.target.name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const allTouched = Object.keys(initialValues).reduce(
      (current, field) => ({ ...current, [field]: true }),
      {}
    );
    setTouched(allTouched);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsLoading(true);

    window.setTimeout(() => {
      setIsLoading(false);
      setSuccess('تم إنشاء الحساب بنجاح. يمكنك الآن تسجيل الدخول.');
      setValues(initialValues);
      setTouched({});
      navigate('/dashboard');
    }, 900);
  };

  const fieldClass = (name) => {
    if (!touched[name]) {
      return 'form-control';
    }

    return errors[name] ? 'form-control is-invalid' : 'form-control is-valid';
  };

  return (
    <div className="page-shell auth-page">
      <ClinicNavbar />

      <main className="auth-main">
        <section className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <div className="auth-card">
                <div className="auth-heading">
                  <span className="eyebrow">تسجيل مريض جديد</span>
                  <h1>إنشاء حساب للمواعيد الطبية</h1>
                  <p>أضف بياناتك الأساسية لتتمكن من حجز المواعيد ومتابعة زياراتك بسهولة.</p>
                </div>

                {success && <div className="alert alert-success">{success}</div>}

                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="firstName">
                        الاسم الأول
                      </label>
                      <input
                        className={fieldClass('firstName')}
                        id="firstName"
                        name="firstName"
                        type="text"
                        value={values.firstName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        autoComplete="given-name"
                      />
                      {touched.firstName && errors.firstName && (
                        <div className="invalid-feedback">{errors.firstName}</div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label" htmlFor="lastName">
                        اسم العائلة
                      </label>
                      <input
                        className={fieldClass('lastName')}
                        id="lastName"
                        name="lastName"
                        type="text"
                        value={values.lastName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        autoComplete="family-name"
                      />
                      {touched.lastName && errors.lastName && (
                        <div className="invalid-feedback">{errors.lastName}</div>
                      )}
                    </div>

                    <div className="col-12">
                      <label className="form-label" htmlFor="registerEmail">
                        البريد الإلكتروني
                      </label>
                      <input
                        className={fieldClass('email')}
                        id="registerEmail"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="أدخل بريدك الإلكتروني"
                        autoComplete="email"
                      />
                      {touched.email && errors.email && (
                        <div className="invalid-feedback">{errors.email}</div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label" htmlFor="registerPassword">
                        كلمة المرور
                      </label>
                      <input
                        className={fieldClass('password')}
                        id="registerPassword"
                        name="password"
                        type="password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        autoComplete="new-password"
                      />
                      {touched.password && errors.password && (
                        <div className="invalid-feedback">{errors.password}</div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label" htmlFor="confirmPassword">
                        تأكيد كلمة المرور
                      </label>
                      <input
                        className={fieldClass('confirmPassword')}
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        value={values.confirmPassword}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        autoComplete="new-password"
                      />
                      {touched.confirmPassword && errors.confirmPassword && (
                        <div className="invalid-feedback">{errors.confirmPassword}</div>
                      )}
                    </div>
                  </div>

                  <button className="btn btn-primary w-100 auth-submit" type="submit" disabled={isLoading}>
                    {isLoading ? 'جارٍ إنشاء الحساب...' : 'إنشاء الحساب'}
                  </button>
                </form>

                <p className="auth-switch">
                  لديك حساب بالفعل؟ <Link to="/login">تسجيل الدخول</Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Register;
