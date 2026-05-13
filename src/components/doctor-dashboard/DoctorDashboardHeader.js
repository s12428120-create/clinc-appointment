function DoctorDashboardHeader({ doctorName, todayDate }) {
  return (
    <header className="doctor-dashboard-header">
      <div>
        <span className="doctor-eyebrow">لوحة الطبيب</span>
        <h1>مرحباً بك، {doctorName}</h1>
        <p>إليك جدول مواعيدك اليوم، مع متابعة واضحة لحالة كل زيارة طبية.</p>
      </div>

      <div className="doctor-date-card">
        <span>تاريخ اليوم</span>
        <strong>{todayDate}</strong>
      </div>
    </header>
  );
}

export default DoctorDashboardHeader;
