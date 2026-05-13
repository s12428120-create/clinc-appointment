const doctorStatusClassMap = {
  متاح: 'available',
  مشغول: 'busy',
  'غير متوفر': 'unavailable',
};

function AdminDoctorCard({ doctor }) {
  return (
    <article className="admin-doctor-card h-100">
      <div className="admin-doctor-header">
        <span className="admin-avatar">{doctor.initial}</span>
        <div>
          <h3>{doctor.name}</h3>
          <p>{doctor.specialty}</p>
        </div>
      </div>

      <div className="admin-doctor-footer">
        <div>
          <span>مواعيد اليوم</span>
          <strong>{doctor.appointmentsToday}</strong>
        </div>
        <span className={`admin-status ${doctorStatusClassMap[doctor.status]}`}>
          {doctor.status}
        </span>
      </div>
    </article>
  );
}

export default AdminDoctorCard;
