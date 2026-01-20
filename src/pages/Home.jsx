import { useState } from 'react';
import StatCard from '../components/StatCard';
import Header from '../components/Header';
import { downloadAsPDF, getCurrentDate } from '../utils/download';
import './Home.css';

const Home = () => {
  const [userData] = useState(() => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  });

  const [itemStatuses, setItemStatuses] = useState({});

  const handleRestore = (itemId) => {
    setItemStatuses(prev => ({
      ...prev,
      [itemId]: { ...prev[itemId], restored: true }
    }));
    // You can add additional logic here like API calls, notifications, etc.
    alert(`${lowStockItems.find(item => item.id === itemId)?.item} has been marked as restored!`);
  };

  const handleAcknowledge = (itemId) => {
    setItemStatuses(prev => ({
      ...prev,
      [itemId]: { ...prev[itemId], acknowledged: true }
    }));
    // You can add additional logic here like API calls, notifications, etc.
    alert(`${lowStockItems.find(item => item.id === itemId)?.item} has been acknowledged!`);
  };

  const todayMenu = {
    breakfast: {
      items: ['Idli (150 pcs)', 'Sambar (25L)', 'Coconut Chutney (5kg)', 'Coffee (30L)'],
      quantity: 68
    },
    lunch: {
      items: ['White Rice (80kg)', 'Dal Curry (25L)', 'Vegetable Curry (15kg)', 'Raita (10L)', 'Papad (200 pcs)'],
      quantity: 132
    },
    dinner: {
      items: ['Chapati (200 pcs)', 'Dal (20L)', 'Mixed Sabzi (12kg)', 'Salad (8kg)'],
      quantity: 52
    }
  };

  const totalFoodPlanned = todayMenu.breakfast.quantity + todayMenu.lunch.quantity + todayMenu.dinner.quantity;

  const stockSummary = {
    currentStock: 2850,
    lowStock: 3,
    totalItems: 12,
    nearExpiry: 2
  };

  const todayConsumption = {
    breakfast: { cooked: 42, consumed: 38, wasted: 4 },
    lunch: { cooked: 135, consumed: 128, wasted: 7 },
    dinner: { cooked: 95, consumed: 87, wasted: 8 }
  };

  const totalCooked = todayConsumption.breakfast.cooked + todayConsumption.lunch.cooked + todayConsumption.dinner.cooked;
  const totalConsumed = todayConsumption.breakfast.consumed + todayConsumption.lunch.consumed + todayConsumption.dinner.consumed;
  const totalWaste = todayConsumption.breakfast.wasted + todayConsumption.lunch.wasted + todayConsumption.dinner.wasted;
  const economicLoss = totalWaste * 180; // ₹180 per kg average

  // Generate dynamic dates (last few days)
  const today = new Date();
  const getDateString = (daysAgo) => {
    const date = new Date(today);
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split('T')[0];
  };

  const lowStockItems = [
    { id: 1, item: 'Dal', quantity: 80, unit: 'kg', threshold: 100, status: 'Low', lastUpdated: getDateString(2) },
    { id: 2, item: 'Vegetables', quantity: 150, unit: 'kg', threshold: 200, status: 'Low', lastUpdated: getDateString(0) },
    { id: 3, item: 'Turmeric Powder', quantity: 30, unit: 'kg', threshold: 50, status: 'Low', lastUpdated: getDateString(7) }
  ];

  const handleDownload = () => {
    const exportData = {
      exportedAt: new Date().toISOString(),
      menu: todayMenu,
      stockSummary,
      consumption: todayConsumption,
      totalCooked,
      totalConsumed,
      totalWaste,
      economicLoss,
      lowStockItems
    };
    downloadAsPDF(exportData, `mess-dashboard-${getCurrentDate()}.pdf`);
  };

  return (
    <>
      <Header 
        title="Dhanalakshmi College of Engineering - Smart Mess Dashboard"
        userName={userData?.name}
        userRole={userData?.role}
        onDownload={handleDownload}
      />
      {/* Welcome Section */}
      <div className="welcome-section">
        <h2 className="welcome-title">
          Welcome, <span className="user-name">{userData?.name || 'User'} 😊</span>
        </h2>
        <br />
        <h4 className="welcome-subtitle">Today’s Mess Performance Overview</h4>
        </div>

        {/* Today's Menu Section */}
        <div className="menu-section enhanced">
          <h3 className="section-title enhanced">🍽️ Today's Menu</h3>
          <div className="menu-cards-grid enhanced">
            <div className="menu-card menu-breakfast enhanced">
              <div className="menu-card-header enhanced">
                <div className="menu-icon-wrapper breakfast">
                  <span className="menu-icon">🌅</span>
                </div>
                <h4>Breakfast</h4>
              </div>
              <div className="menu-items enhanced">
                {todayMenu.breakfast.items.map((item, index) => (
                  <div key={index} className="menu-item enhanced">
                    <span className="item-icon">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="menu-quantity enhanced">
                <span className="quantity-label">Estimated Quantity:</span>
                <span className="quantity-value">{todayMenu.breakfast.quantity} kg</span>
              </div>
            </div>

            <div className="menu-card menu-lunch enhanced">
              <div className="menu-card-header enhanced">
                <div className="menu-icon-wrapper lunch">
                  <span className="menu-icon">☀️</span>
                </div>
                <h4>Lunch</h4>
              </div>
              <div className="menu-items enhanced">
                {todayMenu.lunch.items.map((item, index) => (
                  <div key={index} className="menu-item enhanced">
                    <span className="item-icon">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="menu-quantity enhanced">
                <span className="quantity-label">Estimated Quantity:</span>
                <span className="quantity-value">{todayMenu.lunch.quantity} kg</span>
              </div>
            </div>

            <div className="menu-card menu-dinner enhanced">
              <div className="menu-card-header enhanced">
                <div className="menu-icon-wrapper dinner">
                  <span className="menu-icon">🌙</span>
                </div>
                <h4>Dinner</h4>
              </div>
              <div className="menu-items enhanced">
                {todayMenu.dinner.items.map((item, index) => (
                  <div key={index} className="menu-item enhanced">
                    <span className="item-icon">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="menu-quantity enhanced highlight">
                <span className="quantity-label">Estimated Quantity:</span>
                <span className="quantity-value">{todayMenu.dinner.quantity} kg</span>
              </div>
            </div>
          </div>
          <div className="total-food-planned enhanced">
            <span className="total-label">✅ Total Food Planned Today:</span>
            <span className="total-value">{totalFoodPlanned} kg</span>
          </div>
        </div>

        {/* Stock Summary Section */}
        <div className="stock-summary-section">
          <h3 className="section-title">📦 Stock Summary</h3>
          <div className="stock-summary-grid">
            <StatCard
              title="Current Stock Items"
              value={stockSummary.currentStock.toLocaleString()}
              icon="📦"
              color="blue"
              subtitle="Total units"
            />
            <StatCard
              title="Low Stock Items"
              value={stockSummary.lowStock}
              icon="⚠️"
              color="red"
              subtitle="Items below threshold"
            />
            <StatCard
              title="Total Inventory Items"
              value={stockSummary.totalItems}
              icon="📋"
              color="purple"
              subtitle="Active items"
            />
            <StatCard
              title="Items Near Expiry"
              value={stockSummary.nearExpiry}
              icon="⏰"
              color="orange"
              subtitle="Expiring soon"
            />
          </div>
        </div>

        {/* Consumption vs Wastage Section */}
        <div className="consumption-wastage-section enhanced">
          <h3 className="section-title enhanced">📊 Today's Consumption vs Wastage</h3>
          <div className="consumption-wastage-grid enhanced">
            <div className="consumption-card enhanced">
              <div className="card-header-success enhanced">
                <div className="card-icon-wrapper success">
                  <span className="card-icon">✅</span>
                </div>
                <h4>Today's Consumption</h4>
              </div>
              <div className="consumption-stats enhanced">
                <div className="stat-row enhanced">
                  <span className="stat-label">Breakfast:</span>
                  <span className="stat-value consumed">{todayConsumption.breakfast.consumed} kg</span>
                </div>
                <div className="stat-row enhanced">
                  <span className="stat-label">Lunch:</span>
                  <span className="stat-value consumed">{todayConsumption.lunch.consumed} kg</span>
                </div>
                <div className="stat-row enhanced">
                  <span className="stat-label">Dinner:</span>
                  <span className="stat-value consumed">{todayConsumption.dinner.consumed} kg</span>
                </div>
                <div className="stat-divider enhanced"></div>
                <div className="stat-row enhanced highlight">
                  <span className="stat-label">Total Cooked:</span>
                  <span className="stat-value">{totalCooked} kg</span>
                </div>
                <div className="stat-row enhanced highlight">
                  <span className="stat-label">Total Consumed:</span>
                  <span className="stat-value consumed">{totalConsumed} kg</span>
                </div>
              </div>
            </div>

            <div className="wastage-card enhanced">
              <div className="card-header-danger enhanced">
                <div className="card-icon-wrapper danger">
                  <span className="card-icon">❌</span>
                </div>
                <h4>Today's Wastage</h4>
              </div>
              <div className="wastage-stats enhanced">
                <div className="stat-row enhanced">
                  <span className="stat-label">Breakfast:</span>
                  <span className="stat-value wasted">{todayConsumption.breakfast.wasted} kg</span>
                </div>
                <div className="stat-row enhanced">
                  <span className="stat-label">Lunch:</span>
                  <span className="stat-value wasted">{todayConsumption.lunch.wasted} kg</span>
                </div>
                <div className="stat-row enhanced">
                  <span className="stat-label">Dinner:</span>
                  <span className="stat-value wasted">{todayConsumption.dinner.wasted} kg</span>
                </div>
                <div className="stat-divider enhanced"></div>
                <div className="stat-row enhanced highlight">
                  <span className="stat-label">Total Waste:</span>
                  <span className="stat-value wasted">{totalWaste} kg</span>
                </div>
                <div className="stat-row enhanced highlight">
                  <span className="stat-label">Economic Loss:</span>
                  <span className="stat-value wasted">₹{economicLoss.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tables Section */}
        <div className="tables-section enhanced">
          <div className="table-card enhanced">
            <h3 className="table-title enhanced">⚠️ Low Stock Table</h3>
            
            {/* Desktop Table View */}
            <div className="desktop-view">
              <div className="table-container enhanced">
                <table className="data-table enhanced">
                  <thead>
                    <tr>
                      <th>Item Name</th>
                      <th>Current Quantity</th>
                      <th>Threshold</th>
                      <th>Unit</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lowStockItems.map(item => (
                      <tr key={item.id}>
                        <td className="item-name">{item.item}</td>
                        <td className="quantity low">{item.quantity.toLocaleString()}</td>
                        <td className="threshold">{item.threshold.toLocaleString()}</td>
                        <td>{item.unit}</td>
                        <td>
                          <span className="status-badge low">Low</span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button 
                              className={`action-btn restored ${itemStatuses[item.id]?.restored ? 'disabled' : ''}`}
                              onClick={() => handleRestore(item.id)}
                              disabled={itemStatuses[item.id]?.restored}
                            >
                              {itemStatuses[item.id]?.restored ? '✅ Restored' : '🟡 Restored'}
                            </button>
                            <button 
                              className={`action-btn acknowledged ${itemStatuses[item.id]?.acknowledged ? 'disabled' : ''}`}
                              onClick={() => handleAcknowledge(item.id)}
                              disabled={itemStatuses[item.id]?.acknowledged}
                            >
                              {itemStatuses[item.id]?.acknowledged ? '✅ Acknowledged' : '🟢 Acknowledged'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            
            {/* Mobile Card View */}
            <div className="mobile-view">
              <div className="low-stock-cards-grid">
                {lowStockItems.map(item => (
                  <div key={item.id} className="low-stock-card">
                    <div className="stock-card-header">
                      <div className="item-info">
                        <h4 className="item-name">{item.item}</h4>
                        <span className="status-badge low">Low Stock</span>
                      </div>
                      <div className="quantity-badge">
                        <span className="quantity-value">{item.quantity.toLocaleString()}</span>
                        <span className="unit-label">{item.unit}</span>
                      </div>
                    </div>
                    <div className="stock-card-body">
                      <div className="stock-metric">
                        <span className="metric-label">Current Quantity:</span>
                        <span className="metric-value low">{item.quantity.toLocaleString()} {item.unit}</span>
                      </div>
                      <div className="stock-metric">
                        <span className="metric-label">Threshold:</span>
                        <span className="metric-value">{item.threshold.toLocaleString()} {item.unit}</span>
                      </div>
                      <div className="stock-metric">
                        <span className="metric-label">Last Updated:</span>
                        <span className="metric-value">{item.lastUpdated}</span>
                      </div>
                    </div>
                    <div className="stock-card-footer">
                      <div className="urgency-indicator">
                        <div className="urgency-bar">
                          <div 
                            className="urgency-fill" 
                            style={{
                              width: `${((item.threshold - item.quantity) / item.threshold * 100).toFixed(0)}%`,
                              backgroundColor: ((item.threshold - item.quantity) / item.threshold) > 0.5 ? '#dc2626' : '#f59e0b'
                            }}
                          ></div>
                        </div>
                        <span className="urgency-text">
                          {((item.threshold - item.quantity) / item.threshold * 100).toFixed(0)}% Below Threshold
                        </span>
                      </div>
                      <div className="action-buttons">
                        <button 
                          className={`action-btn restored ${itemStatuses[item.id]?.restored ? 'disabled' : ''}`}
                          onClick={() => handleRestore(item.id)}
                          disabled={itemStatuses[item.id]?.restored}
                        >
                          {itemStatuses[item.id]?.restored ? '✅ Restored' : '🟡 Restored'}
                        </button>
                        <button 
                          className={`action-btn acknowledged ${itemStatuses[item.id]?.acknowledged ? 'disabled' : ''}`}
                          onClick={() => handleAcknowledge(item.id)}
                          disabled={itemStatuses[item.id]?.acknowledged}
                        >
                          {itemStatuses[item.id]?.acknowledged ? '✅ Acknowledged' : '🟢 Acknowledged'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
    </>
  );
};

export default Home;
