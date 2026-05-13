function AppointmentEmptyState({ onClearFilters }) {
  return (
    <div className="appointments-empty-state">
      <div className="appointments-empty-illustration" aria-hidden="true">
        <span className="empty-dot" />
        <span className="empty-dot" />
        <span className="empty-dot" />
        <div className="empty-heart">♥</div>
      </div>

      <span className="appointments-empty-eyebrow">لا توجد مواعيد</span>
      <h3>جرّب تعديل خيارات البحث</h3>
      <p>لا توجد زيارات مطابقة لاسم الطبيب أو الحالة أو التخصص المحدد حالياً.</p>
      <button className="btn btn-medical btn-primary" type="button" onClick={onClearFilters}>
        إعادة ضبط الفلاتر
      </button>
    </div>
  );
}

export default AppointmentEmptyState;

