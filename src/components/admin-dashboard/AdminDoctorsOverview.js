import AdminDoctorCard from './AdminDoctorCard';

function AdminDoctorsOverview({ doctors }) {
  return (
    <section className="admin-panel mt-4">
      <div className="admin-panel-header">
        <div>
          <span className="admin-eyebrow">نظرة على الأطباء</span>
          <h2>حالة الفريق الطبي</h2>
        </div>
      </div>

      <div className="row g-3">
        {doctors.map((doctor) => (
          <div className="col-md-6" key={doctor.id}>
            <AdminDoctorCard doctor={doctor} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default AdminDoctorsOverview;
