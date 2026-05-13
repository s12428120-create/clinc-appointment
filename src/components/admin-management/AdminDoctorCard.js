function DoctorInitials(name) {
  const parts = name.split(' ').filter(Boolean);
  const first = parts[0]?.[0] || '';
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] : '';
  return `${first}${last}`.slice(0, 2);
}

const statusClassMap = {
  متاح: 'admin-status-available',
  مشغول: 'admin-status-busy',
  'غير متوفر': 'admin-status-unavailable',
};

function AdminDoctorCard({ doctor, onEdit, onDelete }) {
  return (
    <article className="admin-doctor-card">
      <div className="admin-doctor-top">
        <span className="admin-avatar">{DoctorInitials(doctor.name)}</span>
        <div className="admin-doctor-meta">
          <h3>{doctor.name}</h3>
          <p>{doctor.specialty}</p>
        </div>
      </div>

      <div className="admin-doctor-days">
        {doctor.workDays.map((d) => (
          <span className="admin-chip" key={d}>
            <span className="admin-day">{d}</span>
          </span>
        ))}
      </div>

      <div className="admin-doctor-actions">
        <span className={`admin-status-badge ${statusClassMap[doctor.status]}`}>{doctor.status}</span>
        <div className="admin-inline-actions">
          <button type="button" className="admin-btn admin-btn-primary" onClick={onEdit}>
            تعديل
          </button>
          <button type="button" className="admin-btn admin-btn-danger" onClick={onDelete}>
            حذف
          </button>
        </div>
      </div>
    </article>
  );
}

export default AdminDoctorCard;

