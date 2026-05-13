import { useEffect, useMemo, useState } from 'react';

const allDays = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
const statuses = ['متاح', 'مشغول', 'غير متوفر'];

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'الرجاء إدخال اسم الطبيب.';
  if (!values.specialty.trim()) errors.specialty = 'الرجاء إدخال التخصص.';
  if (!values.workDays.length) errors.workDays = 'الرجاء اختيار أيام الدوام.';
  if (!values.status) errors.status = 'الرجاء اختيار الحالة.';
  return errors;
}

function AddDoctorForm({ doctors, mode, editingDoctor, onCancelEdit, onSubmitAdd, onSubmitEdit }) {
  const initial = useMemo(() => {
    if (mode === 'edit' && editingDoctor) {
      return {
        name: editingDoctor.name,
        specialty: editingDoctor.specialty,
        workDays: editingDoctor.workDays,
        status: editingDoctor.status,
      };
    }
    return { name: '', specialty: '', workDays: [], status: 'متاح' };
  }, [mode, editingDoctor]);

  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState({});

  useEffect(() => {
    setValues(initial);
    setTouched({});
  }, [initial]);

  const errors = useMemo(() => validate(values), [values]);
  const canSubmit = Object.keys(errors).length === 0;

  const showError = (key) => touched[key] && errors[key];

  const toggleDay = (day) => {
    setValues((v) => {
      const exists = v.workDays.includes(day);
      const next = exists ? v.workDays.filter((d) => d !== day) : [...v.workDays, day];
      return { ...v, workDays: next };
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, specialty: true, workDays: true, status: true });
    if (!canSubmit) return;

    if (mode === 'edit') {
      onSubmitEdit(values);
    } else {
      onSubmitAdd(values);
    }

    setValues({ name: '', specialty: '', workDays: [], status: 'متاح' });
    setTouched({});
  };

  return (
    <div className="admin-section" style={{ background: '#fff' }}>
      <div className="admin-panel-header compact">
        <div>
          <span className="admin-eyebrow">{mode === 'edit' ? 'تعديل الطبيب' : 'إضافة طبيب'}</span>
          <h2 className="admin-subsection-title">{mode === 'edit' ? 'تحديث بيانات الطبيب' : 'إضافة طبيب جديد'}</h2>
        </div>
        {mode === 'edit' && (
          <button type="button" className="admin-btn admin-btn-muted" onClick={onCancelEdit}>
            إلغاء
          </button>
        )}
      </div>

      <div className="admin-section-body">
        <form onSubmit={onSubmit} className="admin-forms-grid">
          <div>
            <label className="admin-form-label">اسم الطبيب</label>
            <input
              className="form-control admin-input mt-2"
              value={values.name}
              onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
              onBlur={() => setTouched((t) => ({ ...t, name: true }))}
              placeholder="مثال: د. أحمد علي"
              dir="rtl"
            />
            {showError('name') && <div className="admin-error">{errors.name}</div>}
          </div>

          <div>
            <label className="admin-form-label">التخصص</label>
            <input
              className="form-control admin-input mt-2"
              value={values.specialty}
              onChange={(e) => setValues((v) => ({ ...v, specialty: e.target.value }))}
              onBlur={() => setTouched((t) => ({ ...t, specialty: true }))}
              placeholder="مثال: طب عام"
              dir="rtl"
            />
            {showError('specialty') && <div className="admin-error">{errors.specialty}</div>}
          </div>

          <div>
            <label className="admin-form-label">أيام الدوام</label>
            <div className="mt-2 d-flex flex-wrap gap-2">
              {allDays.map((day) => {
                const active = values.workDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    className={`btn ${active ? 'btn-success' : 'btn-outline-secondary'} rounded-pill py-2 px-3`}
                    onClick={() => toggleDay(day)}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
            {showError('workDays') && <div className="admin-error">{errors.workDays}</div>}
          </div>

          <div>
            <label className="admin-form-label">الحالة</label>
            <select
              className="form-select admin-input mt-2"
              value={values.status}
              onChange={(e) => setValues((v) => ({ ...v, status: e.target.value }))}
              onBlur={() => setTouched((t) => ({ ...t, status: true }))}
            >
              {statuses.map((s) => (
                <option value={s} key={s}>
                  {s}
                </option>
              ))}
            </select>
            {showError('status') && <div className="admin-error">{errors.status}</div>}
          </div>

          <button type="submit" className="btn btn-primary rounded-4 admin-btn-primary" disabled={!canSubmit}>
            {mode === 'edit' ? 'حفظ التعديلات' : 'إضافة الطبيب'}
          </button>

          <div style={{ color: '#607086', fontWeight: 800, fontSize: '.9rem', lineHeight: 1.6 }}>
            {mode === 'edit'
              ? 'سيتم تحديث بيانات الطبيب داخل القائمة فوراً.'
              : 'سيظهر الطبيب الجديد ضمن بطاقات الأطباء بعد الإضافة.'}
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddDoctorForm;

