
import { memo } from 'react';
import './StatCard.css';

interface StatCardProps {
  title: string;
  value: string;
  icon: string;
  color: string;
  change?: string;
}

function StatCard({
  title,
  value,
  icon,
  color,
  change,
}: StatCardProps) {
  console.log(`Rendering: ${title}`);

  return (
    <div className="stat-card">
      <div
        className="stat-icon"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>

      <div className="stat-info">
        <p className="stat-title">{title}</p>
        <h2>{value}</h2>

        {change && (
          <span className="stat-change">{change}</span>
        )}
      </div>
    </div>
  );
}

export default memo(StatCard);
