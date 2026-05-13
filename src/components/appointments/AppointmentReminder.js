function AppointmentReminder() {
  return (
    <aside className="appointments-reminder">
      <span className="reminder-icon">!</span>
      <div>
        <span className="appointments-eyebrow">تذكير قبل الزيارة</span>
        <h2>استعد لموعدك</h2>
        <p>
          احرص على الوصول قبل الموعد بعشر دقائق، وأحضر الهوية وقائمة الأدوية ليستطيع الفريق
          الطبي خدمتك بسرعة.
        </p>
      </div>
    </aside>
  );
}

export default AppointmentReminder;
