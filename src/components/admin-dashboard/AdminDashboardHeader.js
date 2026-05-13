function AdminDashboardHeader({ adminName, todayDate }) {
  return (
    <header className="admin-dashboard-header">
      <div>
        <span className="admin-eyebrow">لوحة الإدارة</span>
        <h1>مرحباً {adminName}، إليك نظرة سريعة على إدارة العيادة اليوم.</h1>
        <p>
          تابع الأطباء والمرضى والمواعيد من واجهة إدارية واضحة تساعدك على تنظيم العمل
          اليومي بكفاءة.
        </p>
      </div>

      <div className="admin-date-card">
        <span>تاريخ اليوم</span>
        <strong>{todayDate}</strong>
      </div>
    </header>
  );
}

export default AdminDashboardHeader;
