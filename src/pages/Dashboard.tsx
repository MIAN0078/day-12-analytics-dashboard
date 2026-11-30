
import Header from '../components/layout/Header';
import DashboardStats from '../components/dashboard/DashboardStats';
import RevenueChart from '../components/dashboard/RevenueChart';
import SalesChart from '../components/dashboard/SalesChart';
import './Dashboard.css';

function Dashboard() {
  return (
    <div className="page-container">
      <Header title="Dashboard" />

      <div className="welcome-section">
        <div>
          <h2>Welcome back, Admin!</h2>
          <p>Here is your sales performance overview.</p>
        </div>
      </div>

      <DashboardStats />

      <div className="charts-grid">
        <RevenueChart />
        <SalesChart />
      </div>
    </div>
  );
}

export default Dashboard;
