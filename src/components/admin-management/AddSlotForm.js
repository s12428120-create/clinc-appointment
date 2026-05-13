import { useMemo, useState } from 'react';

const days = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];

function validate(values) {
  const errors = {};
  if (!values.day) errors.day = 'الرجاء اختيار اليوم.';
  if (!values.time.trim()) errors.time = 'الرجاء إدخال الوقت.';
  // basic format hint; allow free input with Arabic time
  if (values.time.trim().length < 4) errors.time = 'الوقت قصير جداً، تأكد من إدخاله.';
  return errors;
}

function AddSlotForm({ onAdd }) {
  const [values, setValues] = useState({ day: '', time: '' });
  const [touched, setTouched] = useState({});

  const errors = useMemo(() => validate(values), [values]);
  const canSubmit = Object.keys(errors).length === 0;

  const showError = (key) => touched[key] && errors[key];

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched({ day: true, time: true });
    if (!canSubmit) return;

    onAdd({ day: values.day, time: values.time.trim() });
    setValues({ day: '', time: '' });
    setTouched({});
  };

  return (
    <div className="admin-section" style={{ background: '#fff' }}>
      <div className="admin-panel-header compact">
        <div>
          <span className="admin-eyebrow">إضافة وقت</span>
          <h2 className="admin-subsection-title">وقت جديد متاح</h2>
        </div>
      </div>

      <div className="admin-section-body">
        <form onSubmit={onSubmit} className="admin-forms-grid">
          <div>
            <label className="admin-form-label">اليوم</label>
            <select
              className="form-select admin-input mt-2"
              value={values.day}
              onChange={(e) => setValues((v) => ({ ...v, day: e.target.value }))}
              onBlur={() => setTouched((t) => ({ ...t, day: true }))}
            >
              <option value="">اختر اليوم</option>
              {days.map((d) => (
                <option value={d} key={d}>
                  {d}
                </option>
              ))}
            </select>
            {showError('day') && <div className="admin-error">{errors.day}</div>}
          </div>

          <div>
            <label className="admin-form-label">الوقت</label>
            <input
              className="form-control admin-input mt-2"
              value={values.time}
              onChange={(e) => setValues((v) => ({ ...v, time: e.target.value }))}
              onBlur={() => setTouched((t) => ({ ...t, time: true }))}
              placeholder="مثال: 09:00 ص"
              dir="rtl"
            />
            {showError('time') && <div className="admin-error">{errors.time}</div>}
          </div>

          <button type="submit" className="btn btn-primary rounded-4 admin-btn-primary" disabled={!canSubmit}>
            إضافة الوقت
          </button>

          <div style={{ color: '#607086', fontWeight: 800, fontSize: '.9rem', lineHeight: 1.6 }}>
            عند الإضافة سيتم تعيين الحالة تلقائياً إلى <b>متاح</b>.
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddSlotForm;

