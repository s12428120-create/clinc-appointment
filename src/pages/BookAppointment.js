import { useMemo, useState } from 'react';
import AuthTopNav from '../components/auth/AuthTopNav';
 
import './BookAppointment.css';

const specialties = ['طب عام', 'أمراض القلب', 'طب الأسنان', 'الجلدية', 'طب الأطفال'];

const doctors = [
  {
    id: 1,
    name: 'د. لينا ناصر',
    specialty: 'طب عام',
    description: 'متخصصة في الفحوصات الدورية والرعاية الوقائية ومتابعة صحة الأسرة.',
    workingDays: 'الأحد - الخميس',
    experience: '11 سنة خبرة',
    initial: 'ل',
  },
  {
    id: 2,
    name: 'د. عمر صالح',
    specialty: 'طب عام',
    description: 'خبرة في متابعة الأمراض المزمنة وخطط العافية الشخصية للمرضى.',
    workingDays: 'الاثنين - الخميس',
    experience: '8 سنوات خبرة',
    initial: 'ع',
  },
  {
    id: 3,
    name: 'د. سارة حداد',
    specialty: 'أمراض القلب',
    description: 'متخصصة في تقييم صحة القلب وضغط الدم والمتابعة العلاجية الدقيقة.',
    workingDays: 'الأحد، الثلاثاء، الخميس',
    experience: '14 سنة خبرة',
    initial: 'س',
  },
  {
    id: 4,
    name: 'د. آدم خليل',
    specialty: 'طب الأسنان',
    description: 'يقدم فحوصات الأسنان وخطط التنظيف والعناية الوقائية بالفم.',
    workingDays: 'الاثنين - الأربعاء',
    experience: '9 سنوات خبرة',
    initial: 'آ',
  },
  {
    id: 5,
    name: 'د. رانيا منصور',
    specialty: 'الجلدية',
    description: 'تساعد المرضى في فحص الجلد وعلاج حب الشباب والحساسية وخطط العناية.',
    workingDays: 'الأحد - الثلاثاء',
    experience: '10 سنوات خبرة',
    initial: 'ر',
  },
  {
    id: 6,
    name: 'د. يارا حمدان',
    specialty: 'طب الأطفال',
    description: 'ترعى الأطفال في الزيارات الدورية والتطعيمات ومتابعة النمو.',
    workingDays: 'الأحد - الخميس',
    experience: '12 سنة خبرة',
    initial: 'ي',
  },
];

const timeSlots = [
  { label: '09:00 صباحاً', available: true },
  { label: '10:30 صباحاً', available: true },
  { label: '12:00 ظهراً', available: false },
  { label: '02:30 مساءً', available: true },
  { label: '04:00 مساءً', available: false },
];

const initialBooking = {
  specialty: '',
  doctorId: '',
  date: '',
  time: '',
};

function BookAppointment() {
  const [booking, setBooking] = useState(initialBooking);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const availableDoctors = useMemo(
    () => doctors.filter((doctor) => doctor.specialty === booking.specialty),
    [booking.specialty]
  );

  const selectedDoctor = useMemo(
    () => doctors.find((doctor) => doctor.id === Number(booking.doctorId)),
    [booking.doctorId]
  );

  const minDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  const updateBooking = (field, value) => {
    setBooking((current) => {
      const nextBooking = { ...current, [field]: value };

      if (field === 'specialty') {
        nextBooking.doctorId = '';
        nextBooking.time = '';
      }

      if (field === 'doctorId' || field === 'date') {
        nextBooking.time = '';
      }

      return nextBooking;
    });
    setErrors((current) => ({ ...current, [field]: '' }));
    setSuccessMessage('');
  };

  const validateBooking = () => {
    const nextErrors = {};

    if (!booking.specialty) {
      nextErrors.specialty = 'يرجى اختيار التخصص الطبي.';
    }

    if (!booking.doctorId) {
      nextErrors.doctorId = 'يرجى اختيار الطبيب المناسب.';
    }

    if (!booking.date) {
      nextErrors.date = 'يرجى اختيار تاريخ الموعد.';
    }

    if (!booking.time) {
      nextErrors.time = 'يرجى اختيار وقت متاح للزيارة.';
    }

    return nextErrors;
  };

  const handleConfirm = (event) => {
    event.preventDefault();

    const nextErrors = validateBooking();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsLoading(true);
    setSuccessMessage('');

    window.setTimeout(() => {
      setIsLoading(false);
      setSuccessMessage('تم إرسال طلب الموعد بنجاح. ستظهر تفاصيله ضمن مواعيدك.');
    }, 900);
  };

  return (
    <div className="booking-page">
      <AuthTopNav />

      <main className="booking-main">
        <section className="container">
          <div className="booking-hero">
            <div>
              <span className="booking-eyebrow">حجز موعد</span>
              <h1>اختر زيارتك الطبية القادمة</h1>
              <p>
                حدد التخصص والطبيب والتاريخ والوقت المتاح من خلال خطوات واضحة مصممة لتجربة
                عربية مريحة.
              </p>
            </div>
            <div className="booking-hero-card">
              <span>متوسط مدة الحجز</span>
              <strong>أقل من دقيقتين</strong>
            </div>
          </div>

          <form className="row g-4 align-items-start" onSubmit={handleConfirm} noValidate>
            <div className="col-lg-8">
              <section className="booking-panel">
                <div className="booking-step-heading">
                  <span className="step-number">1</span>
                  <div>
                    <h2>اختر التخصص</h2>
                    <p>ابدأ بتحديد نوع الرعاية الطبية التي تحتاجها.</p>
                  </div>
                </div>

                <div className="specialty-grid">
                  {specialties.map((specialty) => (
                    <button
                      className={`specialty-option${booking.specialty === specialty ? ' active' : ''}`}
                      type="button"
                      key={specialty}
                      onClick={() => updateBooking('specialty', specialty)}
                    >
                      <span>{specialty}</span>
                    </button>
                  ))}
                </div>
                {errors.specialty && <p className="booking-error">{errors.specialty}</p>}
              </section>

              <section className="booking-panel">
                <div className="booking-step-heading">
                  <span className="step-number">2</span>
                  <div>
                    <h2>اختر الطبيب</h2>
                    <p>تتغير قائمة الأطباء تلقائياً حسب التخصص الذي اخترته.</p>
                  </div>
                </div>

                {!booking.specialty ? (
                  <div className="empty-state">اختر تخصصاً لعرض الأطباء المتاحين.</div>
                ) : (
                  <div className="doctor-grid">
                    {availableDoctors.map((doctor) => (
                      <article
                        className={`doctor-card${booking.doctorId === String(doctor.id) ? ' active' : ''}`}
                        key={doctor.id}
                      >
                        <div className="doctor-card-header">
                          <span className="doctor-initial">{doctor.initial}</span>
                          <div>
                            <h3>{doctor.name}</h3>
                            <p>{doctor.specialty}</p>
                          </div>
                        </div>
                        <p className="doctor-description">{doctor.description}</p>
                        <div className="doctor-meta">
                          <span>{doctor.workingDays}</span>
                          <span>{doctor.experience}</span>
                        </div>
                        <button
                          className="btn btn-outline-primary w-100"
                          type="button"
                          onClick={() => updateBooking('doctorId', String(doctor.id))}
                        >
                          {booking.doctorId === String(doctor.id) ? 'تم الاختيار' : 'اختيار الطبيب'}
                        </button>
                      </article>
                    ))}
                  </div>
                )}
                {errors.doctorId && <p className="booking-error">{errors.doctorId}</p>}
              </section>

              <section className="booking-panel">
                <div className="booking-step-heading">
                  <span className="step-number">3</span>
                  <div>
                    <h2>اختر التاريخ</h2>
                    <p>حدد اليوم الأنسب لزيارتك القادمة.</p>
                  </div>
                </div>

                <input
                  className={`form-control booking-date-input${errors.date ? ' is-invalid' : ''}`}
                  type="date"
                  min={minDate}
                  value={booking.date}
                  onChange={(event) => updateBooking('date', event.target.value)}
                />
                {errors.date && <p className="booking-error">{errors.date}</p>}
              </section>

              <section className="booking-panel">
                <div className="booking-step-heading">
                  <span className="step-number">4</span>
                  <div>
                    <h2>اختر الوقت المتاح</h2>
                    <p>تظهر الأوقات غير المتاحة بوضوح حتى تختار الموعد المناسب.</p>
                  </div>
                </div>

                <div className="time-slot-grid">
                  {timeSlots.map((slot) => (
                    <button
                      className={`time-slot${booking.time === slot.label ? ' active' : ''}`}
                      type="button"
                      key={slot.label}
                      disabled={!slot.available}
                      onClick={() => updateBooking('time', slot.label)}
                    >
                      <strong>{slot.label}</strong>
                      <span>{slot.available ? 'متاح' : 'غير متاح'}</span>
                    </button>
                  ))}
                </div>
                {errors.time && <p className="booking-error">{errors.time}</p>}
              </section>
            </div>

            <div className="col-lg-4">
              <aside className="booking-summary">
                <span className="booking-eyebrow">ملخص الموعد</span>
                <h2>راجع التفاصيل</h2>

                <div className="summary-list">
                  <div>
                    <span>التخصص</span>
                    <strong>{booking.specialty || 'لم يتم الاختيار بعد'}</strong>
                  </div>
                  <div>
                    <span>الطبيب</span>
                    <strong>{selectedDoctor?.name || 'لم يتم الاختيار بعد'}</strong>
                  </div>
                  <div>
                    <span>التاريخ</span>
                    <strong>{booking.date || 'لم يتم الاختيار بعد'}</strong>
                  </div>
                  <div>
                    <span>الوقت</span>
                    <strong>{booking.time || 'لم يتم الاختيار بعد'}</strong>
                  </div>
                </div>

                {successMessage && <div className="booking-success">{successMessage}</div>}

                <button className="btn btn-primary w-100 confirm-booking-button" type="submit" disabled={isLoading}>
                  {isLoading ? 'جارٍ تأكيد الموعد...' : 'تأكيد الموعد'}
                </button>
              </aside>

              <aside className="booking-info-card">
                <span className="info-icon">!</span>
                <div>
                  <h2>قبل موعدك</h2>
                  <p>
                    يرجى الوصول قبل الموعد بعشر دقائق وإحضار الهوية وقائمة الأدوية وأي تقارير
                    طبية حديثة.
                  </p>
                </div>
              </aside>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default BookAppointment;
