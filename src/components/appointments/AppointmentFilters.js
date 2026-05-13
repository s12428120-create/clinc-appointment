function AppointmentFilters({ filters, specialties, statuses, onFilterChange, onClearFilters }) {
  return (
    <section className="appointments-filter-panel">
      <div className="filter-heading">
        <div>
          <span className="appointments-eyebrow">تصفية المواعيد</span>
          <h2>ابحث عن موعد</h2>
        </div>
        <button className="btn btn-outline-primary btn-sm" type="button" onClick={onClearFilters}>
          مسح الفلاتر
        </button>
      </div>

      <div className="row g-3">
        <div className="col-md-4">
          <label className="form-label" htmlFor="appointmentSearch">
            اسم الطبيب
          </label>
          <input
            className="form-control"
            id="appointmentSearch"
            type="search"
            value={filters.search}
            onChange={(event) => onFilterChange('search', event.target.value)}
            placeholder="ابحث باسم الطبيب"
          />
        </div>

        <div className="col-md-4">
          <label className="form-label" htmlFor="appointmentStatus">
            حالة الموعد
          </label>
          <select
            className="form-select"
            id="appointmentStatus"
            value={filters.status}
            onChange={(event) => onFilterChange('status', event.target.value)}
          >
            {statuses.map((status) => (
              <option value={status} key={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label" htmlFor="appointmentSpecialty">
            التخصص
          </label>
          <select
            className="form-select"
            id="appointmentSpecialty"
            value={filters.specialty}
            onChange={(event) => onFilterChange('specialty', event.target.value)}
          >
            {specialties.map((specialty) => (
              <option value={specialty} key={specialty}>
                {specialty}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}

export default AppointmentFilters;
