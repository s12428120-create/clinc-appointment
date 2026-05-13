function AdminHelperInfoBlock({ title, items }) {
  return (
    <aside className="admin-helper">
      <h3>{title}</h3>
      <div className="admin-helper-items">
        {items.map((item) => (
          <div className="admin-helper-item" key={item.title}>
            <span className="admin-helper-icon">{item.icon}</span>
            <div>
              <h4>{item.title}</h4>
              <p>{item.message}</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default AdminHelperInfoBlock;

