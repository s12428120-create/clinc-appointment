import { useMemo, useState } from 'react';
import AuthTopNav from '../components/auth/AuthTopNav';

import DoctorAppointmentsSection from '../components/doctor-dashboard/DoctorAppointmentsSection';
import DoctorDashboardHeader from '../components/doctor-dashboard/DoctorDashboardHeader';
import DoctorInfoCard from '../components/doctor-dashboard/DoctorInfoCard';
import DoctorSummaryCards from '../components/doctor-dashboard/DoctorSummaryCards';
import NextPatientCard from '../components/doctor-dashboard/NextPatientCard';
import './DoctorDashboard.css';

const doctorName = 'د. لينا ناصر';

const initialAppointments = [
  {
    id: 1,
    patientName: 'ليان خالد',
    initial: 'ل',
    specialty: 'طب عام',
    time: '09:00 صباحاً',
    reason: 'متابعة نتائج الفحوصات الدورية',
    note: 'تحتاج مراجعة آخر تحليل دم قبل بدء الزيارة.',
    status: 'مؤكد',
  },
  {
    id: 2,
    patientName: 'أحمد ناصر',
    initial: 'أ',
    specialty: 'أمراض القلب',
    time: '10:30 صباحاً',
    reason: 'مراجعة ضغط الدم وخطة العلاج',
    note: 'يرجى التأكد من قراءات الضغط المنزلية خلال الأسبوع الماضي.',
    status: 'قيد الانتظار',
  },
  {
    id: 3,
    patientName: 'سارة محمود',
    initial: 'س',
    specialty: 'الجلدية',
    time: '12:00 ظهراً',
    reason: 'استشارة حول حساسية الجلد',
    note: 'زيارة قصيرة لمراجعة استجابة العلاج الموضعي.',
    status: 'مكتمل',
  },
  {
    id: 4,
    patientName: 'كريم عادل',
    initial: 'ك',
    specialty: 'طب الأطفال',
    time: '02:15 مساءً',
    reason: 'زيارة متابعة وتقييم النمو',
    note: 'يرافقه ولي الأمر، مع سجل التطعيمات السابق.',
    status: 'مؤكد',
  },
  {
    id: 5,
    patientName: 'نور حمدان',
    initial: 'ن',
    specialty: 'طب الأسنان',
    time: '04:00 مساءً',
    reason: 'فحص دوري وتنظيف الأسنان',
    note: 'تم إلغاء الموعد بناءً على طلب المريضة.',
    status: 'ملغي',
  },
];

const workInfo = [
  {
    label: 'عدد الساعات اليوم',
    value: '7 ساعات عمل',
  },
  {
    label: 'تذكير بالمواعيد',
    value: 'راجع الحالات المنتظرة قبل الظهيرة',
  },
  {
    label: 'ملاحظة تنظيمية',
    value: 'حدّث حالة الموعد بعد كل زيارة مباشرة',
  },
];

function DoctorDashboard() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [feedback, setFeedback] = useState('');
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const todayDate = useMemo(
    () =>
      new Intl.DateTimeFormat('ar', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date()),
    []
  );

  const summary = useMemo(
    () => ({
      today: appointments.length,
      upcoming: appointments.filter((appointment) =>
        ['مؤكد', 'قيد الانتظار'].includes(appointment.status)
      ).length,
      completed: appointments.filter((appointment) => appointment.status === 'مكتمل').length,
      cancelled: appointments.filter((appointment) => appointment.status === 'ملغي').length,
    }),
    [appointments]
  );

  const nextPatient = useMemo(
    () => appointments.find((appointment) => ['مؤكد', 'قيد الانتظار'].includes(appointment.status)),
    [appointments]
  );

  const updateAppointmentStatus = (appointmentId, nextStatus) => {
    const selected = appointments.find((appointment) => appointment.id === appointmentId);

    setAppointments((current) =>
      current.map((appointment) =>
        appointment.id === appointmentId ? { ...appointment, status: nextStatus } : appointment
      )
    );

    setSelectedAppointment(null);
    setFeedback(`تم تحديث موعد ${selected.patientName} إلى: ${nextStatus}`);
  };

  const handleViewDetails = (appointment) => {
    setSelectedAppointment(appointment);
    setFeedback(`تفاصيل سريعة لموعد ${appointment.patientName}`);
  };

  return (
    <div className="doctor-dashboard-page">
      <AuthTopNav />


      <main className="doctor-dashboard-main">
        <section className="container">
          <DoctorDashboardHeader doctorName={doctorName} todayDate={todayDate} />
          <DoctorSummaryCards summary={summary} />

          <div className="row g-4 align-items-start">
            <div className="col-lg-8">
              <DoctorAppointmentsSection
                appointments={appointments}
                feedback={feedback}
                selectedAppointment={selectedAppointment}
                onViewDetails={handleViewDetails}
                onCompleteAppointment={(appointmentId) => updateAppointmentStatus(appointmentId, 'مكتمل')}
                onCancelAppointment={(appointmentId) => updateAppointmentStatus(appointmentId, 'ملغي')}
              />
            </div>

            <div className="col-lg-4">
              <NextPatientCard patient={nextPatient} />
              <DoctorInfoCard workInfo={workInfo} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default DoctorDashboard;
