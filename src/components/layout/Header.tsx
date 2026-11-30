
import './Header.css';

interface HeaderProps {
  title: string;
}

function Header({ title }: HeaderProps) {
  return (
    <header className="dashboard-header">
      <div>
        <p className="header-breadcrumb">Pages / {title}</p>
        <h1>{title}</h1>
      </div>

      <div className="header-right">
        <div className="header-date">
          📅 {new Date().toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })}
        </div>

        <div className="notification-icon">🔔</div>

        <div className="header-profile">
          <div className="profile-avatar">A</div>
          <span>Admin</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
