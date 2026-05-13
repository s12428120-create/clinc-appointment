function DoctorInfoCard({ workInfo }) {
  return (
    <aside className="doctor-info-card">
      <span className="doctor-info-icon">م</span>
      <div>
        <span className="doctor-eyebrow">معلومات العمل</span>
        <h2>ملخص اليوم</h2>

        <ul>
          {workInfo.map((item) => (
            <li key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default DoctorInfoCard;
