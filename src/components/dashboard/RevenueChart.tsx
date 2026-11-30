
import { useAnalytics } from '../../hooks/useAnalytics';
import { formatCurrency } from '../../utils/calculations';
import './RevenueChart.css';

function RevenueChart() {
  const { monthlyRevenue } = useAnalytics();

  const maxRevenue = Math.max(
    ...monthlyRevenue.map((item) => item.revenue),
    1
  );

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3>Revenue Overview</h3>
          <p>Monthly completed sales revenue</p>
        </div>
        <span className="chart-badge">2026</span>
      </div>

      <div className="revenue-chart">
        {monthlyRevenue.map((item) => (
          <div className="revenue-bar-group" key={item.month}>
            <div className="revenue-bar-wrapper">
              <div
                className="revenue-bar"
                style={{
                  height: `${(item.revenue / maxRevenue) * 100}%`,
                }}
                title={formatCurrency(item.revenue)}
              />
            </div>

            <span className="revenue-month">
              {new Date(`${item.month}-01`).toLocaleDateString('en-US', {
                month: 'short',
              })}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RevenueChart;
