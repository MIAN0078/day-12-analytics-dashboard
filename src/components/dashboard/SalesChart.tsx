
import { useAnalytics } from '../../hooks/useAnalytics';
import './SalesChart.css';

function SalesChart() {
  const { statusDistribution } = useAnalytics();

  const total = statusDistribution.reduce(
    (sum, item) => sum + item.count,
    0
  );

  const completed = statusDistribution.find(
    (item) => item.status === 'Completed'
  )?.count ?? 0;

  const pending = statusDistribution.find(
    (item) => item.status === 'Pending'
  )?.count ?? 0;

  const cancelled = statusDistribution.find(
    (item) => item.status === 'Cancelled'
  )?.count ?? 0;

  const completedPercent = total ? (completed / total) * 100 : 0;
  const pendingPercent = total ? (pending / total) * 100 : 0;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3>Order Status</h3>
          <p>Distribution of all orders</p>
        </div>
        <span className="chart-badge">Overview</span>
      </div>

      <div className="sales-chart">
        <div
          className="sales-donut"
          style={{
            background: `conic-gradient(
              #4f46e5 0% ${completedPercent}%,
              #f59e0b ${completedPercent}% ${completedPercent + pendingPercent}%,
              #ef4444 ${completedPercent + pendingPercent}% 100%
            )`,
          }}
        >
          <div className="sales-donut-inner">
            <strong>{total.toLocaleString()}</strong>
            <span>Total Orders</span>
          </div>
        </div>

        <div className="sales-legend">
          <div className="legend-item">
            <span className="legend-dot" style={{ background: '#4f46e5' }} />
            Completed: {completed.toLocaleString()}
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ background: '#f59e0b' }} />
            Pending: {pending.toLocaleString()}
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ background: '#ef4444' }} />
            Cancelled: {cancelled.toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SalesChart;
