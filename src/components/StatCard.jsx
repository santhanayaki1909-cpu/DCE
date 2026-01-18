import './StatCard.css';

const StatCard = ({ title, value, icon, color, subtitle }) => {
  return (
    <div className={`stat-card stat-card-${color}`}>
      <div className="stat-card-content">
        <div className="stat-card-info">
          <div className="stat-card-title">{title}</div>
          <div className="stat-card-value">{value}</div>
          {subtitle && <div className="stat-card-subtitle">{subtitle}</div>}
        </div>
        <div className="stat-card-icon">{icon}</div>
      </div>
      <div className={`stat-card-accent stat-card-accent-${color}`}></div>
    </div>
  );
};

export default StatCard;
