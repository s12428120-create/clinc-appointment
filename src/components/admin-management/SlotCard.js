const statusClassMap = {
  متاح: 'admin-status-available',
  محجوز: 'admin-status-unavailable',
};

function SlotCard({ slot, onDelete, onToggleStatus }) {
  return (
    <article className="admin-slot-card">
      <div className="admin-slot-top">
        <div className="admin-slot-meta">
          <h3>{slot.day}</h3>
          <p className="admin-slot-time">{slot.time}</p>
        </div>
        <div className={`admin-status-badge ${statusClassMap[slot.status]}`}>{slot.status}</div>
      </div>

      <div className="admin-doctor-actions" style={{ marginTop: 16 }}>
        <span style={{ color: '#607086', fontWeight: 900, fontSize: '.9rem' }}>إجراءات الوقت</span>
        <div className="admin-inline-actions">
          <button type="button" className="admin-btn admin-btn-success" onClick={onToggleStatus}>
            تغيير الحالة
          </button>
          <button type="button" className="admin-btn admin-btn-danger" onClick={onDelete}>
            حذف
          </button>
        </div>
      </div>
    </article>
  );
}

export default SlotCard;

