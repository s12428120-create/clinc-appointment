import { useMemo, useState } from 'react';
import SlotCard from './SlotCard';
import AddSlotForm from './AddSlotForm';

const statuses = ['متاح', 'محجوز'];
const statusClassMap = {
  متاح: 'admin-status-available',
  محجوز: 'admin-status-unavailable',
};

function SlotsManagementSection({ slots, setSlots }) {
  const [lastAdded, setLastAdded] = useState(null);

  const onDeleteSlot = (id) => {
    setSlots(slots.filter((s) => s.id !== id));
  };

  const onToggleStatus = (id) => {
    setSlots(
      slots.map((s) => {
        if (s.id !== id) return s;
        const nextStatus = s.status === 'متاح' ? 'محجوز' : 'متاح';
        return { ...s, status: nextStatus };
      })
    );
  };

  const headerCount = useMemo(() => {
    const availableCount = slots.filter((s) => s.status === 'متاح').length;
    return `${availableCount} وقت متاح`;
  }, [slots]);

  return (
    <section className="admin-section mt-4">
      <div className="admin-panel-header">
        <div>
          <span className="admin-eyebrow">إدارة الأوقات المتاحة</span>
          <h2 className="admin-subsection-title">تحديد الأيام والوقت مع إمكانية التحكم بالحالة</h2>
        </div>
        <span className={`admin-status-badge ${statusClassMap['متاح']}`}>{headerCount}</span>
      </div>

      <div className="admin-section-body">
        <div className="row g-4 align-items-start">
          <div className="col-lg-7">
            <div className="admin-card-grid">
              {slots.map((slot) => (
                <SlotCard
                  key={slot.id}
                  slot={slot}
                  onDelete={() => onDeleteSlot(slot.id)}
                  onToggleStatus={() => onToggleStatus(slot.id)}
                />
              ))}
            </div>
          </div>

          <div className="col-lg-5">
            <AddSlotForm
              onAdd={(values) => {
                const nextId = slots.length ? Math.max(...slots.map((s) => s.id)) + 1 : 1;
                const next = {
                  id: nextId,
                  day: values.day,
                  time: values.time,
                  status: 'متاح',
                };
                setSlots([...slots, next]);
                setLastAdded(next);
              }}
            />
            {lastAdded && (
              <div className="mt-3" style={{ border: '1px solid rgba(217,228,239,.95)', borderRadius: 12, padding: 14, background: '#fbfdff' }}>
                <div style={{ fontWeight: 900, color: '#102a43' }}>تمت الإضافة بنجاح</div>
                <div style={{ color: '#607086', fontWeight: 800, marginTop: 6, lineHeight: 1.7 }}>
                  {lastAdded.day} — {lastAdded.time}
                </div>
                <div className={`admin-status-badge admin-status-available mt-2`}>متاح</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SlotsManagementSection;

