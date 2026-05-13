import DoctorAppointmentCard from './DoctorAppointmentCard';

function DoctorAppointmentsSection({
  appointments,
  feedback,
  selectedAppointment,
  onViewDetails,
  onCompleteAppointment,
  onCancelAppointment,
}) {
  return (
    <section className="doctor-panel">
      <div className="doctor-panel-header">
        <div>
          <span className="doctor-eyebrow">مواعيد اليوم</span>
          <h2>قائمة المرضى المجدولة.</h2>
        </div>
        <span className="doctor-count">{appointments.length} مواعيد</span>
      </div>

      {feedback && <div className="doctor-feedback">{feedback}</div>}

      {selectedAppointment && (
        <div className="doctor-detail-note">
          <strong>{selectedAppointment.patientName}</strong>
          <span>{selectedAppointment.reason}</span>
        </div>
      )}

      <div className="doctor-appointments-list">
        {appointments.map((appointment) => (
          <DoctorAppointmentCard
            appointment={appointment}
            key={appointment.id}
            onViewDetails={() => onViewDetails(appointment)}
            onComplete={() => onCompleteAppointment(appointment.id)}
            onCancel={() => onCancelAppointment(appointment.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default DoctorAppointmentsSection;
