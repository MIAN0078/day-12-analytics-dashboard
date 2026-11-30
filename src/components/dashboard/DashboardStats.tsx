
import StatCard from '../common/StatCard';
import { useAnalytics } from '../../hooks/useAnalytics';
import { formatCurrency, formatNumber } from '../../utils/calculations';
import './DashboardStats.css';

function DashboardStats() {
  const { stats } = useAnalytics();

  const statItems = [
    {
      title: 'Total Revenue',
      value: formatCurrency(stats.totalRevenue),
      icon: '💰',
      color: '#dcfce7',
      change: 'Completed orders',
    },
    {
      title: 'Total Orders',
      value: formatNumber(stats.totalOrders),
      icon: '📦',
      color: '#dbeafe',
      change: 'All sales orders',
    },
    {
      title: 'Total Customers',
      value: formatNumber(stats.totalCustomers),
      icon: '👥',
      color: '#fef3c7',
      change: 'Unique customers',
    },
    {
      title: 'Average Order Value',
      value: formatCurrency(stats.averageOrderValue),
      icon: '📈',
      color: '#f3e8ff',
      change: 'Per completed order',
    },
  ];

  return (
    <div className="dashboard-stats">
      {statItems.map((item) => (
        <StatCard key={item.title} {...item} />
      ))}
    </div>
  );
}

export default DashboardStats;
