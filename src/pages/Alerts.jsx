import { useState, useEffect } from 'react';
import Header from '../components/Header';
import { downloadAsJSON, getCurrentDate } from '../utils/download';
import './Alerts.css';

const Alerts = () => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setUserData(JSON.parse(user));
    }
  }, []);

  // Generate dynamic timestamps
  const getTimestamp = (hoursAgo, minutesAgo = 0) => {
    const date = new Date();
    date.setHours(date.getHours() - hoursAgo);
    date.setMinutes(date.getMinutes() - minutesAgo);
    return date.toLocaleString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getExpiryDate = (daysFromNow) => {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    return date.toISOString().split('T')[0];
  };

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'low-stock',
      title: 'Low Stock Alert',
      message: 'Vegetables stock is below 250 kg. Please restock soon to avoid shortage.',
      item: 'Vegetables',
      currentStock: '200 kg',
      threshold: '250 kg',
      priority: 'high',
      timestamp: getTimestamp(2, 30)
    },
    {
      id: 2,
      type: 'low-stock',
      title: 'Low Stock Alert',
      message: 'Dal stock is below 100 kg. Please restock soon to avoid shortage.',
      item: 'Dal',
      currentStock: '80 kg',
      threshold: '100 kg',
      priority: 'high',
      timestamp: getTimestamp(3, 45)
    },
    {
      id: 3,
      type: 'expiry',
      title: 'Near Expiry Items',
      message: 'Sugar batch #12345 is expiring in 3 days. Please use it first.',
      item: 'Sugar',
      expiryDate: getExpiryDate(3),
      daysRemaining: 3,
      priority: 'medium',
      timestamp: getTimestamp(4)
    },
    {
      id: 4,
      type: 'wastage',
      title: 'High Wastage Alert',
      message: 'Wastage has increased by 25% compared to last week. Please review menu planning.',
      wastagePercentage: 25,
      previousWeek: '40 kg',
      currentWeek: '50 kg',
      priority: 'medium',
      timestamp: getTimestamp(19)
    },
    {
      id: 5,
      type: 'expiry',
      title: 'Near Expiry Items',
      message: 'Cooking Oil batch #67890 is expiring in 7 days.',
      item: 'Cooking Oil',
      expiryDate: getExpiryDate(7),
      daysRemaining: 7,
      priority: 'low',
      timestamp: getTimestamp(17)
    },
    {
      id: 6,
      type: 'wastage',
      title: 'High Wastage Alert',
      message: 'Breakfast wastage is 20% higher than average. Consider adjusting portions.',
      meal: 'Breakfast',
      wastagePercentage: 20,
      average: '12 kg',
      current: '15 kg',
      priority: 'low',
      timestamp: getTimestamp(42)
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [acknowledged, setAcknowledged] = useState([]);

  const filteredAlerts = filter === 'all'
    ? alerts
    : alerts.filter(alert => alert.type === filter);

  const handleAcknowledge = (id) => {
    setAcknowledged([...acknowledged, id]);
  };

  const handleDismiss = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ef4444';
      case 'medium':
        return '#f59e0b';
      case 'low':
        return '#3b82f6';
      default:
        return '#666';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return '🔴';
      case 'medium':
        return '🟡';
      case 'low':
        return '🔵';
      default:
        return '⚪';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'low-stock':
        return '📦';
      case 'expiry':
        return '⏰';
      case 'wastage':
        return '⚠️';
      default:
        return '📢';
    }
  };

  const alertCounts = {
    all: alerts.length,
    'low-stock': alerts.filter(a => a.type === 'low-stock').length,
    expiry: alerts.filter(a => a.type === 'expiry').length,
    wastage: alerts.filter(a => a.type === 'wastage').length
  };

  return (
    <>
      <Header 
        title="Alerts & Notifications" 
        userName={userData?.name} 
        userRole={userData?.role}
        onDownload={() => {
          const exportData = {
            exportedAt: new Date().toISOString(),
            alerts: filteredAlerts,
            totalAlerts: alerts.length,
            lowStockCount: alertCounts['low-stock'],
            expiryCount: alertCounts.expiry,
            wastageCount: alertCounts.wastage
          };
          downloadAsJSON(exportData, `alerts-${getCurrentDate()}.json`);
        }}
      />
      <div className="alerts-header">
        <div className="alerts-summary">
          <h2>Active Alerts</h2>
          <p>You have {alerts.length} active alert{alerts.length !== 1 ? 's' : ''}</p>
        </div>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
            >
              All ({alertCounts.all})
            </button>
            <button
              className={`filter-btn ${filter === 'low-stock' ? 'active' : ''}`}
              onClick={() => setFilter('low-stock')}
            >
              Low Stock ({alertCounts['low-stock']})
            </button>
            <button
              className={`filter-btn ${filter === 'expiry' ? 'active' : ''}`}
              onClick={() => setFilter('expiry')}
            >
              Expiry ({alertCounts.expiry})
            </button>
            <button
              className={`filter-btn ${filter === 'wastage' ? 'active' : ''}`}
              onClick={() => setFilter('wastage')}
            >
              Wastage ({alertCounts.wastage})
            </button>
          </div>
        </div>

        <div className="alerts-grid">
          {filteredAlerts.map(alert => (
            <div
              key={alert.id}
              className={`alert-card alert-${alert.type} ${acknowledged.includes(alert.id) ? 'acknowledged' : ''}`}
              style={{ borderLeftColor: getPriorityColor(alert.priority) }}
            >
              <div className="alert-card-header">
                <div className="alert-type-icon">{getTypeIcon(alert.type)}</div>
                <div className="alert-header-content">
                  <div className="alert-title-row">
                    <h3 className="alert-title">{alert.title}</h3>
                    <span className="priority-badge" style={{ backgroundColor: getPriorityColor(alert.priority) + '20', color: getPriorityColor(alert.priority) }}>
                      {getPriorityIcon(alert.priority)} {alert.priority.toUpperCase()}
                    </span>
                  </div>
                  <p className="alert-timestamp">{alert.timestamp}</p>
                </div>
              </div>

              <div className="alert-card-body">
                <p className="alert-message">{alert.message}</p>
                <div className="alert-details">
                  {alert.type === 'low-stock' && (
                    <div className="detail-row">
                      <span className="detail-label">Item:</span>
                      <span className="detail-value">{alert.item}</span>
                    </div>
                  )}
                  {alert.type === 'low-stock' && (
                    <div className="detail-row">
                      <span className="detail-label">Current Stock:</span>
                      <span className="detail-value">{alert.currentStock}</span>
                    </div>
                  )}
                  {alert.type === 'low-stock' && (
                    <div className="detail-row">
                      <span className="detail-label">Threshold:</span>
                      <span className="detail-value">{alert.threshold}</span>
                    </div>
                  )}
                  {alert.type === 'expiry' && (
                    <div className="detail-row">
                      <span className="detail-label">Item:</span>
                      <span className="detail-value">{alert.item}</span>
                    </div>
                  )}
                  {alert.type === 'expiry' && (
                    <div className="detail-row">
                      <span className="detail-label">Expiry Date:</span>
                      <span className="detail-value">{alert.expiryDate}</span>
                    </div>
                  )}
                  {alert.type === 'expiry' && (
                    <div className="detail-row">
                      <span className="detail-label">Days Remaining:</span>
                      <span className="detail-value">{alert.daysRemaining} days</span>
                    </div>
                  )}
                  {alert.type === 'wastage' && (
                    <div className="detail-row">
                      <span className="detail-label">Wastage Increase:</span>
                      <span className="detail-value">{alert.wastagePercentage}%</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="alert-card-actions">
                {!acknowledged.includes(alert.id) && (
                  <button
                    className="acknowledge-btn"
                    onClick={() => handleAcknowledge(alert.id)}
                  >
                    ✓ Acknowledge
                  </button>
                )}
                {acknowledged.includes(alert.id) && (
                  <span className="acknowledged-label">✓ Acknowledged</span>
                )}
                <button
                  className="dismiss-btn"
                  onClick={() => handleDismiss(alert.id)}
                >
                  Dismiss
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredAlerts.length === 0 && (
          <div className="no-alerts">
            <div className="no-alerts-icon">✅</div>
            <h3>No Alerts</h3>
            <p>All clear! No {filter !== 'all' ? filter : ''} alerts at the moment.</p>
          </div>
        )}
    </>
  );
};

export default Alerts;
