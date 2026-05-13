import { useMemo, useState } from 'react';
import AdminDoctorCard from './AdminDoctorCard';
import AddDoctorForm from './AddDoctorForm';

const statusClassMap = {
  متاح: 'admin-status-available',
  مشغول: 'admin-status-busy',
  'غير متوفر': 'admin-status-unavailable',
};

function DoctorsManagementSection({ doctors, setDoctors }) {
  const [editingId, setEditingId] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const editingDoctor = useMemo(() => doctors.find((d) => d.id === editingId) || null, [doctors, editingId]);

  const onDeleteDoctor = (id) => {
    setDoctors(doctors.filter((d) => d.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditMode(false);
    }
  };

  const onStartEdit = (id) => {
    setEditingId(id);
    setEditMode(true);
  };

  const onCancelEdit = () => {
    setEditingId(null);
    setEditMode(false);
  };

  const onSaveDoctor = (payload) => {
    setDoctors(doctors.map((d) => (d.id === payload.id ? payload : d)));
    setEditingId(null);
    setEditMode(false);
  };

  const headerRightHint = editingDoctor
    ? (
      <span className={`admin-status-badge ${statusClassMap[editingDoctor.status]}`}>
        يتم التعديل: {editingDoctor.status}
      </span>
    )
    : null;

  return (
    <section className="admin-section mt-3">
      <div className="admin-panel-header">
        <div>
          <span className="admin-eyebrow">إدارة الأطباء</span>
          <h2 className="admin-subsection-title">حالة الفريق الطبي وإدارة بيانات الأطباء</h2>
        </div>
        {headerRightHint}
      </div>

      <div className="admin-section-body">
        <div className="row g-4 align-items-start">
          <div className="col-lg-7">
            <div className="admin-card-grid">
              {doctors.map((doctor) => (
                <AdminDoctorCard
                  key={doctor.id}
                  doctor={doctor}
                  onDelete={() => onDeleteDoctor(doctor.id)}
                  onEdit={() => onStartEdit(doctor.id)}
                />
              ))}
            </div>
          </div>

          <div className="col-lg-5">
            <AddDoctorForm
              doctors={doctors}
              mode={editMode ? 'edit' : 'add'}
              editingDoctor={editingDoctor}
              onCancelEdit={onCancelEdit}
              onSubmitAdd={(values) => {
                const nextId = doctors.length ? Math.max(...doctors.map((d) => d.id)) + 1 : 1;
                setDoctors([
                  ...doctors,
                  {
                    id: nextId,
                    name: values.name.trim(),
                    specialty: values.specialty.trim(),
                    workDays: values.workDays,
                    status: values.status,
                  },
                ]);
              }}
              onSubmitEdit={(values) => {
                if (!editingDoctor) return;
                onSaveDoctor({
                  ...editingDoctor,
                  name: values.name.trim(),
                  specialty: values.specialty.trim(),
                  workDays: values.workDays,
                  status: values.status,
                });
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default DoctorsManagementSection;

