import { Link } from 'react-router-dom';

function AdminQuickActions({ actions }) {
  return (
    <section className="admin-panel">
      <div className="admin-panel-header compact">
        <div>
          <span className="admin-eyebrow">إجراءات سريعة</span>
          <h2>إدارة مباشرة</h2>
        </div>
      </div>

      <div className="admin-actions-grid">
        {actions.map((action) => {
          const content = (
            <>
              <span className="admin-action-icon">{action.icon}</span>
              <span>
                <strong>{action.title}</strong>
                <small>{action.description}</small>
              </span>
            </>
          );

          if (action.path) {
            return (
              <Link
                className="admin-action-card text-decoration-none"
                to={action.path}
                key={action.title}
              >
                {content}
              </Link>
            );
          }

          return (
            <button className="admin-action-card" type="button" key={action.title}>
              {content}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default AdminQuickActions;

