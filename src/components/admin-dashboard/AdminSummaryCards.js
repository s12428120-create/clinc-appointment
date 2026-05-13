const summaryCardMeta = [
  {
    key: 'doctors',
    title: 'عدد الأطباء',
    description: 'الأطباء المسجلون في النظام',
    icon: 'ط',
    accent: 'primary',
  },
  {
    key: 'patients',
    title: 'عدد المرضى',
    description: 'ملفات المرضى النشطة',
    icon: 'م',
    accent: 'success',
  },
  {
    key: 'todayAppointments',
    title: 'مواعيد اليوم',
    description: 'إجمالي الحجوزات المجدولة',
    icon: 'ح',
    accent: 'info',
  },
  {
    key: 'cancelledAppointments',
    title: 'المواعيد الملغاة',
    description: 'تحتاج متابعة إدارية',
    icon: '!',
    accent: 'warning',
  },
];

function AdminSummaryCards({ summary }) {
  return (
    <section className="row g-4 admin-summary-row">
      {summaryCardMeta.map((card) => (
        <div className="col-sm-6 col-xl-3" key={card.key}>
          <article className="admin-summary-card h-100">
            <span className={`admin-summary-icon ${card.accent}`}>{card.icon}</span>
            <div>
              <strong>{summary[card.key]}</strong>
              <h2>{card.title}</h2>
              <p>{card.description}</p>
            </div>
          </article>
        </div>
      ))}
    </section>
  );
}

export default AdminSummaryCards;
