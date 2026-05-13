function AdminManagementPageHeader() {
  return (
    <div className="admin-mgmt-header">
      <h2 className="admin-mgmt-title">إدارة النظام</h2>
      <p className="admin-mgmt-subtitle">
        أدوات تنظيم فريق العيادة: إدارة الأطباء وإدارة الأوقات المتاحة بشكل واضح وموثوق.
      </p>
      <div className="admin-mgmt-breadcrumb">
        <span className="admin-pill">لوحة إدارة الأطباء</span>
        <span className="admin-pill">لوحة إدارة الأوقات</span>
      </div>
    </div>
  );
}

export default AdminManagementPageHeader;

