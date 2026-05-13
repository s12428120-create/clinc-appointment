import { useMemo, useState } from 'react';
import AdminDashboardHeader from '../components/admin-dashboard/AdminDashboardHeader';
import AdminDoctorsOverview from '../components/admin-dashboard/AdminDoctorsOverview';
import AdminInfoBlock from '../components/admin-dashboard/AdminInfoBlock';
import AdminQuickActions from '../components/admin-dashboard/AdminQuickActions';
import AdminRecentAppointments from '../components/admin-dashboard/AdminRecentAppointments';
import AdminSummaryCards from '../components/admin-dashboard/AdminSummaryCards';
import AuthTopNav from '../components/auth/AuthTopNav';

import './AdminDashboard.css';

const appointmentsMock = [
  {
    id: 1,
    patientName: 'ليان خالد',
    initial: 'ل',
    doctorName: 'د. لينا ناصر',
    specialty: 'طب عام',
    time: '09:00 صباحاً',
    status: 'مؤكد',
  },
  {
    id: 2,
    patientName: 'أحمد ناصر',
    initial: 'أ',
    doctorName: 'د. سارة حداد',
    specialty: 'أمراض القلب',
    time: '10:30 صباحاً',
    status: 'قيد الانتظار',
  },
  {
    id: 3,
    patientName: 'مريم عادل',
    initial: 'م',
    doctorName: 'د. آدم خليل',
    specialty: 'طب الأسنان',
    time: '12:15 ظهراً',
    status: 'مكتمل',
  },
  {
    id: 4,
    patientName: 'كريم محمود',
    initial: 'ك',
    doctorName: 'د. رانيا منصور',
    specialty: 'الجلدية',
    time: '02:00 مساءً',
    status: 'ملغي',
  },
];

const doctorsMock = [
  {
    id: 1,
    name: 'د. لينا ناصر',
    initial: 'ل',
    specialty: 'طب عام',
    appointmentsToday: 9,
    status: 'متاح',
  },
  {
    id: 2,
    name: 'د. سارة حداد',
    initial: 'س',
    specialty: 'أمراض القلب',
    appointmentsToday: 6,
    status: 'مشغول',
  },
  {
    id: 3,
    name: 'د. آدم خليل',
    initial: 'آ',
    specialty: 'طب الأسنان',
    appointmentsToday: 7,
    status: 'متاح',
  },
  {
    id: 4,
    name: 'د. رانيا منصور',
    initial: 'ر',
    specialty: 'الجلدية',
    appointmentsToday: 4,
    status: 'غير متوفر',
  },
];

const quickActions = [
  {
    title: 'إدارة الأطباء',
    description: 'تعديل قائمة الأطباء وتحديث حالتهم وأيام دوامهم.',
    icon: 'ط',
    path: '/admin-management',
  },
  {
    title: 'إدارة الأوقات',
    description: 'تنظيم أيام وأوقات العمل وتغيير حالة الإتاحة.',
    icon: 'و',
    path: '/admin-management',
  },
  {
    title: 'عرض التقارير',
    description: 'مراجعة مؤشرات الأداء اليومية.',
    icon: 'ت',
  },
];

function AdminDashboard() {
  const [appointments] = useState(appointmentsMock);
  const [doctors] = useState(doctorsMock);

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
      doctors: doctors.length,
      patients: 248,
      todayAppointments: appointments.length,
      cancelledAppointments: appointments.filter((appointment) => appointment.status === 'ملغي').length,
    }),
    [appointments, doctors]
  );

  return (
    <div className="admin-dashboard-page">
      <AuthTopNav />


      <main className="admin-dashboard-main">
        <section className="container">
          <AdminDashboardHeader adminName="أستاذة مريم" todayDate={todayDate} />
          <AdminSummaryCards summary={summary} />

          <div className="row g-4 align-items-start">
            <div className="col-xl-8">
              <AdminRecentAppointments appointments={appointments} />
              <AdminDoctorsOverview doctors={doctors} />
            </div>

            <div className="col-xl-4">
              <AdminQuickActions actions={quickActions} />
              <AdminInfoBlock
                title="ملاحظة تشغيلية"
                message="يوجد موعد واحد ملغي اليوم. يفضل التواصل مع المريض لإعادة الجدولة وتحديث توفر الطبيب قبل نهاية الدوام."
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;

