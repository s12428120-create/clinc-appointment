import AppointmentCard from './AppointmentCard';
import AppointmentEmptyState from './AppointmentEmptyState';

function AppointmentsList({ appointments, onClearFilters }) {
  return (
    <section className="appointments-list-panel">
      <div className="appointments-list-header">
        <div>
          <span className="appointments-eyebrow">قائمة المواعيد</span>
          <h2>زياراتك</h2>
        </div>
        <span className="appointments-count">{appointments.length} نتيجة</span>
      </div>

      {appointments.length > 0 ? (
        <div className="appointments-list">
          {appointments.map((appointment) => (
            <AppointmentCard appointment={appointment} key={appointment.id} />
          ))}
        </div>
      ) : (
        <AppointmentEmptyState onClearFilters={onClearFilters} />
      )}
    </section>
  );
}

export default AppointmentsList;
