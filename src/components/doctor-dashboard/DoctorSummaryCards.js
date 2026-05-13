const summaryCards = [
  {
    key: 'today',
    title: 'عدد مواعيد اليوم',
    description: 'إجمالي الزيارات المجدولة في العيادة',
    icon: 'ح',
    accent: 'primary',
  },
  {
    key: 'upcoming',
    title: 'المواعيد القادمة',
    description: 'زيارات مؤكدة أو بانتظار التأكيد',
    icon: 'ق',
    accent: 'info',
  },
  {
    key: 'completed',
    title: 'المواعيد المكتملة',
    description: 'زيارات تم إنهاؤها بنجاح',
    icon: '✓',
    accent: 'success',
  },
  {
    key: 'cancelled',
    title: 'المواعيد الملغاة',
    description: 'زيارات تم إلغاؤها اليوم',
    icon: '!',
    accent: 'warning',
  },
];

function DoctorSummaryCards({ summary }) {
  return (
    <section className="row g-4 doctor-summary-row">
      {summaryCards.map((card) => (
        <div className="col-sm-6 col-xl-3" key={card.key}>
          <article className="doctor-summary-card h-100">
            <span className={`doctor-summary-icon ${card.accent}`}>{card.icon}</span>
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

export default DoctorSummaryCards;
