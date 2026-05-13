function AppointmentsHeader({ currentDate }) {
  return (
    <header className="appointments-header">
      <div>
        <div className="appointments-title-wrap">
          <span className="appointments-eyebrow">مواعيدي</span>
          <h1 className="appointments-title">إدارة زياراتك الطبية</h1>
        </div>
        <p className="appointments-subtitle">راجع المواعيد القادمة والسابقة، وتابع حالة كل زيارة، وحافظ على جدولك الصحي منظماً.</p>
      </div>

      <div className="appointments-date-card" aria-label="اليوم">
        <span>اليوم</span>
        <strong>{currentDate}</strong>
      </div>
    </header>
  );
}

export default AppointmentsHeader;

