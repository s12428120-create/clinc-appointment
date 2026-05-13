import ClinicNavbar from '../components/ClinicNavbar';

const features = [
  {
    title: 'حجز طبي واضح وسريع',
    text: 'يستطيع المريض اختيار التخصص والطبيب والوقت المناسب بخطوات بسيطة ومريحة.',
  },
  {
    title: 'تنظيم أفضل للمواعيد',
    text: 'واجهة مرتبة تساعد على متابعة زيارات العيادة القادمة والحالات المهمة بسهولة.',
  },
  {
    title: 'تجربة مريحة للمريض',
    text: 'تقلل الانتظار والاتصالات المتكررة وتمنح المريض صورة واضحة قبل الزيارة.',
  },
];

function Home() {
  return (
    <div className="page-shell">
      <ClinicNavbar />

      <main>
        <section className="hero-section">
          <div className="container">
            <div className="row align-items-center gy-5">
              <div className="col-lg-6">
                <span className="eyebrow">نظام حديث لحجز المواعيد الطبية</span>
                <h1 className="hero-title">احجز موعدك الطبي بسهولة واطمئنان.</h1>
                <p className="hero-copy">
                  عيادتي تساعد المرضى على حجز الزيارات الطبية ومتابعتها من مكان واحد، مع تجربة
                  عربية واضحة تقلل الانتظار وتسهّل التواصل مع العيادة.
                </p>

              </div>

              <div className="col-lg-6">
                <div className="hero-panel">
                  <div className="hero-panel-header">
                    <div>
                      <p className="mb-1 text-muted small">اليوم</p>
                      <h2 className="h5 mb-0">نظرة على المواعيد</h2>
                    </div>
                    <span className="status-pill">العيادة تعمل بانتظام</span>
                  </div>

                  <div className="appointment-card">
                    <div>
                      <p className="appointment-time">09:30 صباحاً</p>
                      <h3 className="h6 mb-1">استشارة طب عام</h3>
                      <p className="text-muted mb-0">د. لينا ناصر</p>
                    </div>
                    <span className="badge text-bg-success-subtle">مؤكد</span>
                  </div>

                  <div className="appointment-card">
                    <div>
                      <p className="appointment-time">11:00 صباحاً</p>
                      <h3 className="h6 mb-1">فحص أسنان</h3>
                      <p className="text-muted mb-0">د. آدم خليل</p>
                    </div>
                    <span className="badge text-bg-primary-subtle">قادم</span>
                  </div>

                  <div className="summary-grid">
                    <div>
                      <strong>24</strong>
                      <span>موعداً</span>
                    </div>
                    <div>
                      <strong>8</strong>
                      <span>أوقات متاحة</span>
                    </div>
                    <div>
                      <strong>96%</strong>
                      <span>زيارات في موعدها</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="features-section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">تجربة طبية منظمة</span>
              <h2>كل ما يحتاجه المريض لحجز زيارة بثقة</h2>
            </div>

            <div className="row g-4">
              {features.map((feature, index) => (
                <div className="col-md-4" key={feature.title}>
                  <div className="feature-card h-100">
                    <span className="feature-icon">{index + 1}</span>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
