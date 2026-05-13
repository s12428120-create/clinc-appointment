const statusClassMap = {
  مؤكد: 'confirmed',
  'قيد الانتظار': 'pending',
  مكتمل: 'completed',
  ملغي: 'cancelled',
};

function DoctorAppointmentCard({ appointment, onViewDetails, onComplete, onCancel }) {
  const isCompleted = appointment.status === 'مكتمل';
  const isCancelled = appointment.status === 'ملغي';
  const isClosed = isCompleted || isCancelled;

  return (
    <article className="doctor-appointment-card">
      <div className="doctor-patient-info">
        <span className="doctor-patient-avatar">{appointment.initial}</span>
        <div>
          <h3>{appointment.patientName}</h3>
          <p>{appointment.specialty}</p>
        </div>
      </div>

      <div className="doctor-appointment-details">
        <div>
          <span>وقت الموعد</span>
          <strong>{appointment.time}</strong>
        </div>
        <div>
          <span>سبب الزيارة</span>
          <strong>{appointment.reason}</strong>
        </div>
      </div>

      <div className="doctor-appointment-actions">
        <span className={`doctor-status ${statusClassMap[appointment.status]}`}>
          {appointment.status}
        </span>

        <div className="doctor-action-buttons">
          <button className="btn btn-outline-primary btn-sm" type="button" onClick={onViewDetails}>
            عرض التفاصيل
          </button>
          <button className="btn btn-success btn-sm" type="button" disabled={isClosed} onClick={onComplete}>
            إنهاء الموعد
          </button>
          <button className="btn btn-outline-danger btn-sm" type="button" disabled={isClosed} onClick={onCancel}>
            إلغاء الموعد
          </button>
        </div>
      </div>
    </article>
  );
}

export default DoctorAppointmentCard;
