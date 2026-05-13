import { useMemo, useState } from 'react';
import AppointmentFilters from '../components/appointments/AppointmentFilters';
import AppointmentReminder from '../components/appointments/AppointmentReminder';
import AppointmentSummaryCards from '../components/appointments/AppointmentSummaryCards';
import AppointmentsHeader from '../components/appointments/AppointmentsHeader';
import AppointmentsList from '../components/appointments/AppointmentsList';
import AuthTopNav from '../components/auth/AuthTopNav';

import './MyAppointments.css';

const appointmentData = [
  {
    id: 1,
    doctorName: 'د. لينا ناصر',
    specialty: 'طب عام',
    date: '14 مايو 2026',
    time: '09:30 صباحاً',
    location: 'غرفة 204',
    status: 'مؤكد',
    statusKey: 'confirmed',
    initial: 'ل',
  },
  {
    id: 2,
    doctorName: 'د. سارة حداد',
    specialty: 'أمراض القلب',
    date: '18 مايو 2026',
    time: '11:00 صباحاً',
    location: 'قسم القلب',
    status: 'بانتظار التأكيد',
    statusKey: 'pending',
    initial: 'س',
  },
  {
    id: 3,
    doctorName: 'د. آدم خليل',
    specialty: 'طب الأسنان',
    date: '28 أبريل 2026',
    time: '02:30 مساءً',
    location: 'عيادة الأسنان',
    status: 'مكتمل',
    statusKey: 'completed',
    initial: 'آ',
  },
  {
    id: 4,
    doctorName: 'د. رانيا منصور',
    specialty: 'الجلدية',
    date: '25 مايو 2026',
    time: '04:00 مساءً',
    location: 'غرفة 118',
    status: 'مؤكد',
    statusKey: 'confirmed',
    initial: 'ر',
  },
  {
    id: 5,
    doctorName: 'د. يارا حمدان',
    specialty: 'طب الأطفال',
    date: '19 أبريل 2026',
    time: '10:30 صباحاً',
    location: 'وحدة رعاية الأسرة',
    status: 'ملغي',
    statusKey: 'cancelled',
    initial: 'ي',
  },
];

const defaultFilters = {
  search: '',
  status: 'كل الحالات',
  specialty: 'كل التخصصات',
};

const statuses = ['كل الحالات', 'مؤكد', 'بانتظار التأكيد', 'مكتمل', 'ملغي'];

function MyAppointments() {
  const [filters, setFilters] = useState(defaultFilters);

  const specialties = useMemo(
    () => ['كل التخصصات', ...new Set(appointmentData.map((appointment) => appointment.specialty))],
    []
  );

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

  const summary = useMemo(
    () => [
      {
        label: 'قادمة',
        value: appointmentData.filter((appointment) =>
          ['confirmed', 'pending'].includes(appointment.statusKey)
        ).length,
        icon: 'ق',
        accent: 'primary',
      },
      {
        label: 'مكتملة',
        value: appointmentData.filter((appointment) => appointment.statusKey === 'completed').length,
        icon: '✓',
        accent: 'success',
      },
      {
        label: 'تحتاج متابعة',
        value: appointmentData.filter((appointment) =>
          ['pending', 'cancelled'].includes(appointment.statusKey)
        ).length,
        icon: '!',
        accent: 'warning',
      },
    ],
    []
  );

  const filteredAppointments = useMemo(() => {
    const normalizedSearch = filters.search.trim().toLowerCase();

    return appointmentData.filter((appointment) => {
      const matchesSearch = appointment.doctorName.toLowerCase().includes(normalizedSearch);
      const matchesStatus = filters.status === 'كل الحالات' || appointment.status === filters.status;
      const matchesSpecialty =
        filters.specialty === 'كل التخصصات' || appointment.specialty === filters.specialty;

      return matchesSearch && matchesStatus && matchesSpecialty;
    });
  }, [filters]);

  const handleFilterChange = (field, value) => {
    setFilters((current) => ({ ...current, [field]: value }));
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
  };

  return (
    <div className="appointments-page">
      <AuthTopNav />


      <main className="appointments-main">
        <div className="container">
          <AppointmentsHeader currentDate={currentDate} />
          <AppointmentSummaryCards summary={summary} />

          <div className="row g-4 align-items-start">
            <div className="col-lg-8">
              <AppointmentFilters
                filters={filters}
                specialties={specialties}
                statuses={statuses}
                onFilterChange={handleFilterChange}
                onClearFilters={clearFilters}
              />
              <AppointmentsList appointments={filteredAppointments} onClearFilters={clearFilters} />
            </div>

            <div className="col-lg-4">
              <AppointmentReminder />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default MyAppointments;
