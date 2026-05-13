function NextPatientCard({ patient }) {
  return (
    <aside className="next-patient-card">
      <span className="doctor-eyebrow">المريض التالي</span>
      {patient ? (
        <>
          <h2>{patient.patientName}</h2>
          <strong>{patient.time}</strong>
          <p>{patient.note}</p>
        </>
      ) : (
        <>
          <h2>لا توجد زيارات قادمة</h2>
          <p>تم الانتهاء من جميع المواعيد النشطة لهذا اليوم.</p>
        </>
      )}
    </aside>
  );
}

export default NextPatientCard;
