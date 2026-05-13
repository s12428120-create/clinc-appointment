function AppointmentSummaryCards({ summary }) {
  return (
    <section className="row g-4 appointments-summary">
      {summary.map((item) => (
        <div className="col-md-4" key={item.label}>
          <div className="appointments-summary-card">
            <span className={`summary-icon ${item.accent}`}>{item.icon}</span>
            <div>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default AppointmentSummaryCards;
