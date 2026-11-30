
import './Sidebar.css';

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

function Sidebar({ activePage, onNavigate }: SidebarProps) {
  const menuItems = [
    { name: 'Dashboard', icon: '📊' },
    { name: 'Orders', icon: '📦' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>📈</span>
        <h2>SalesPro</h2>
      </div>

      <p className="sidebar-label">MAIN MENU</p>

      <nav>
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`sidebar-link ${
              activePage === item.name ? 'active' : ''
            }`}
            onClick={() => onNavigate(item.name)}
          >
            <span>{item.icon}</span>
            {item.name}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-avatar">A</div>
        <div>
          <strong>Admin User</strong>
          <small>Administrator</small>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
