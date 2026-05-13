import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import AuthTopNav from '../components/auth/AuthTopNav';

import './PatientDashboard.css';

const summaryCards = [
  {
    title: 'حجز موعد',
    description: 'اختر الطبيب والوقت المناسب واحجز زيارتك القادمة خلال دقائق.',
    icon: '+',
    accent: 'primary',
    path: '/book-appointment',
  },
  {
    title: 'مواعيدي',
    description: 'راجع الزيارات القادمة والأوقات والأطباء وحالة كل موعد.',
    icon: 'م',
    accent: 'success',
    path: '/appointments',
  },
  {
    title: 'الملف الطبي',
    description: 'حافظ على بيانات التواصل ومعلومات المريض محدثة ومنظمة.',
    icon: 'ص',
    accent: 'info',
    path: '/dashboard',
  },
];

const appointments = [
  {
    id: 1,
    doctorName: 'د. لينا ناصر',
    specialty: 'طب الأسرة',
    date: '14 مايو 2026',
    time: '09:30 صباحاً',
    status: 'مؤكد',
    statusKey: 'confirmed',
    initial: 'ل',
  },
  {
    id: 2,
    doctorName: 'د. آدم خليل',
    specialty: 'طب الأسنان',
    date: '18 مايو 2026',
    time: '11:00 صباحاً',
    status: 'بانتظار التأكيد',
    statusKey: 'pending',
    initial: 'آ',
  },
  {
    id: 3,
    doctorName: 'د. سارة حداد',
    specialty: 'أمراض القلب',
    date: '22 مايو 2026',
    time: '02:15 مساءً',
    status: 'مؤكد',
    statusKey: 'confirmed',
    initial: 'س',
  },
];

const quickActions = ['حجز موعد جديد', 'تحديث بياناتي', 'عرض جدول المواعيد'];

function PatientDashboard() {
  const currentDate = useMemo(
    () =>
      new Intl.DateTimeFormat('ar', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date()),
    []
  );

  const getStatusClass = (statusKey) => `dashboard-status ${statusKey}`;

  return (
    <div className="dashboard-page">
      <AuthTopNav />


      <main className="dashboard-main">
        <section className="container">
          <div className="dashboard-header">
            <div>
              <span className="dashboard-eyebrow">لوحة المريض</span>
              <h1>مرحباً بعودتك، ميساء</h1>
              <p>هنا تجد ملخص مواعيدك الطبية وروابط سريعة لإدارة زياراتك في العيادة.</p>
            </div>
            <div className="dashboard-date-card">
              <span>اليوم</span>
              <strong>{currentDate}</strong>
            </div>
          </div>

          <div className="row g-4 dashboard-summary">
            {summaryCards.map((card) => (
              <div className="col-md-6 col-xl-4" key={card.title}>
                <Link className="dashboard-summary-card text-decoration-none" to={card.path}>
                  <span className={`dashboard-card-icon ${card.accent}`}>{card.icon}</span>
                  <span className="dashboard-card-copy">
                    <strong>{card.title}</strong>
                    <small>{card.description}</small>
                  </span>
                </Link>
              </div>
            ))}
          </div>

          <div className="row g-4 align-items-start">
            <div className="col-lg-8">
              <section className="dashboard-panel">
                <div className="dashboard-panel-header">
                  <div>
                    <span className="dashboard-eyebrow">المواعيد القادمة</span>
                    <h2>زياراتك الطبية التالية</h2>
                  </div>
                  <span className="dashboard-count">{appointments.length} مواعيد مجدولة</span>
                </div>

                <div className="appointment-list">
                  {appointments.map((appointment) => (
                    <article className="dashboard-appointment-card" key={appointment.id}>
                      <div className="appointment-doctor">
                        <span className="doctor-avatar">{appointment.initial}</span>
                        <div>
                          <h3>{appointment.doctorName}</h3>
                          <p>{appointment.specialty}</p>
                        </div>
                      </div>

                      <div className="appointment-meta">
                        <div>
                          <span>التاريخ</span>
                          <strong>{appointment.date}</strong>
                        </div>
                        <div>
                          <span>الوقت</span>
                          <strong>{appointment.time}</strong>
                        </div>
                      </div>

                      <span className={getStatusClass(appointment.statusKey)}>{appointment.status}</span>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            <div className="col-lg-4">
              <section className="dashboard-panel dashboard-side-panel">
                <div className="dashboard-panel-header compact">
                  <div>
                    <span className="dashboard-eyebrow">إجراءات سريعة</span>
                    <h2>إدارة الرعاية</h2>
                  </div>
                </div>

                <div className="quick-action-list">
                  {quickActions.map((action) => (
                    <button className="quick-action-button" type="button" key={action}>
                      <span>{action}</span>
                      <strong>انتقال</strong>
                    </button>
                  ))}
                </div>
              </section>

              <section className="health-tip-card">
                <span className="health-tip-icon">!</span>
                <div>
                  <span className="dashboard-eyebrow">تذكير صحي</span>
                  <h2>استعد قبل زيارتك</h2>
                  <p>
                    أحضر قائمة الأدوية ونتائج الفحوصات الأخيرة، ويفضل الوصول قبل الموعد بعشر
                    دقائق لتسجيل الدخول بهدوء.
                  </p>
                </div>
              </section>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default PatientDashboard;
