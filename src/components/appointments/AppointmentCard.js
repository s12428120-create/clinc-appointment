function AppointmentCard({ appointment }) {
  const statusClass = appointment.statusKey;

  return (
    <article className="appointment-card-item">
      <div className="appointment-doctor-block">
        <span className="appointment-avatar" aria-hidden="true">
          {appointment.initial}
        </span>
        <div className="appointment-doctor-meta">
          <h3>{appointment.doctorName}</h3>
          <p>{appointment.specialty}</p>
        </div>
      </div>

      <div className="appointment-detail-grid">
        <div className="appointment-detail">
          <span>التاريخ</span>
          <strong>{appointment.date}</strong>
        </div>
        <div className="appointment-detail">
          <span>الوقت</span>
          <strong>{appointment.time}</strong>
        </div>
        <div className="appointment-detail">
          <span>المكان</span>
          <strong>{appointment.location}</strong>
        </div>
      </div>

      <div className="appointment-actions">
        <div className="appointment-status-row">
          <span className={`appointment-status ${statusClass}`}>{appointment.status}</span>
        </div>
        <button className="btn btn-medical btn-outline-primary btn-sm" type="button">
          عرض التفاصيل
        </button>
      </div>
    </article>
  );
}

export default AppointmentCard;

