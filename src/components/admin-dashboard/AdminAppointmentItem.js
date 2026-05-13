const statusClassMap = {
  مؤكد: 'confirmed',
  مكتمل: 'completed',
  'قيد الانتظار': 'pending',
  ملغي: 'cancelled',
};

function AdminAppointmentItem({ appointment }) {
  return (
    <article className="admin-appointment-item">
      <div className="admin-patient-block">
        <span className="admin-avatar">{appointment.initial}</span>
        <div>
          <h3>{appointment.patientName}</h3>
          <p>{appointment.doctorName}</p>
        </div>
      </div>

      <div className="admin-appointment-meta">
        <div>
          <span>التخصص</span>
          <strong>{appointment.specialty}</strong>
        </div>
        <div>
          <span>وقت الموعد</span>
          <strong>{appointment.time}</strong>
        </div>
      </div>

      <span className={`admin-status ${statusClassMap[appointment.status]}`}>
        {appointment.status}
      </span>
    </article>
  );
}

export default AdminAppointmentItem;
