function AdminInfoBlock({ title, message }) {
  return (
    <aside className="admin-info-card">
      <span className="admin-info-icon">م</span>
      <div>
        <span className="admin-eyebrow">تنبيه إداري</span>
        <h2>{title}</h2>
        <p>{message}</p>
      </div>
    </aside>
  );
}

export default AdminInfoBlock;
