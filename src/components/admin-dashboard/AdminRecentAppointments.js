import AdminAppointmentItem from './AdminAppointmentItem';

function AdminRecentAppointments({ appointments }) {
  return (
    <section className="admin-panel">
      <div className="admin-panel-header">
        <div>
          <span className="admin-eyebrow">المواعيد الأخيرة</span>
          <h2>متابعة حركة المواعيد</h2>
        </div>
        <span className="admin-count">{appointments.length} مواعيد</span>
      </div>

      <div className="admin-appointments-list">
        {appointments.map((appointment) => (
          <AdminAppointmentItem appointment={appointment} key={appointment.id} />
        ))}
      </div>
    </section>
  );
}

export default AdminRecentAppointments;
