import { useState } from 'react';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import { downloadAsJSON, formatDateDisplay, getCurrentDate } from '../utils/download';
import './Inventory.css';

const Inventory = () => {
  // Generate dynamic dates
  const getDateString = (daysAgo) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split('T')[0];
  };

  const [items, setItems] = useState([
    { id: 1, name: 'Rice', quantity: 1500, unit: 'kg', pricePerUnit: 45, lastUpdated: getDateString(0) },
    { id: 2, name: 'Wheat Flour', quantity: 800, unit: 'kg', pricePerUnit: 38, lastUpdated: getDateString(1) },
    { id: 3, name: 'Dal', quantity: 80, unit: 'kg', pricePerUnit: 120, lastUpdated: getDateString(2) },
    { id: 4, name: 'Vegetables', quantity: 200, unit: 'kg', pricePerUnit: 60, lastUpdated: getDateString(0) },
    { id: 5, name: 'Cooking Oil', quantity: 150, unit: 'L', pricePerUnit: 180, lastUpdated: getDateString(3) },
    { id: 6, name: 'Spices Mix', quantity: 50, unit: 'kg', pricePerUnit: 350, lastUpdated: getDateString(4) },
    { id: 7, name: 'Sugar', quantity: 120, unit: 'kg', pricePerUnit: 55, lastUpdated: getDateString(5) },
    { id: 8, name: 'Salt', quantity: 75, unit: 'kg', pricePerUnit: 25, lastUpdated: getDateString(6) },
    { id: 9, name: 'Turmeric Powder', quantity: 30, unit: 'kg', pricePerUnit: 280, lastUpdated: getDateString(7) },
    { id: 10, name: 'Red Chilli Powder', quantity: 25, unit: 'kg', pricePerUnit: 320, lastUpdated: getDateString(8) }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    unit: 'kg'
  });

  const units = ['kg', 'L', 'pieces', 'packets'];

  const todayUsage = {
    rice: 45,
    vegetables: 35,
    oil: 8,
    dal: 25,
    spices: 5,
    sugar: 8,
    salt: 3,
    wheatFlour: 28
  };

  const currentStock = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalStockValue = items.reduce((sum, item) => sum + (item.quantity * (item.pricePerUnit || 0)), 0);
  const todayUsageTotal = Object.values(todayUsage).reduce((a, b) => a + b, 0);

  // 3-level stock status system with thresholds
  const getStockStatus = (item) => {
    const quantity = item.quantity;
    let minThreshold, safeThreshold;

    // Different thresholds based on unit type
    if (item.unit === 'kg' || item.unit === 'L') {
      minThreshold = 100;  // Critical threshold
      safeThreshold = 200; // Safe threshold
    } else {
      minThreshold = 20;   // Critical threshold for pieces/packets
      safeThreshold = 50;  // Safe threshold for pieces/packets
    }

    if (quantity < minThreshold) {
      return { status: 'LOW', color: 'red', priority: 1 };
    } else if (quantity < safeThreshold) {
      return { status: 'MODERATE', color: 'yellow', priority: 2 };
    } else {
      return { status: 'GOOD', color: 'green', priority: 3 };
    }
  };

  // Sort items by status priority (LOW first, then MODERATE, then GOOD)
  const sortedItems = [...items].sort((a, b) => {
    const statusA = getStockStatus(a);
    const statusB = getStockStatus(b);
    return statusA.priority - statusB.priority;
  });

  const lowStockItems = sortedItems.filter(item => getStockStatus(item).status === 'LOW');

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({ name: '', quantity: '', unit: 'kg', pricePerUnit: '' });
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      quantity: item.quantity.toString(),
      unit: item.unit,
      pricePerUnit: item.pricePerUnit?.toString() || ''
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const today = getCurrentDate();

    if (editingItem) {
      setItems(items.map(item =>
        item.id === editingItem.id
          ? { ...item, ...formData, quantity: parseFloat(formData.quantity), pricePerUnit: parseFloat(formData.pricePerUnit || 0), lastUpdated: today }
          : item
      ));
    } else {
        const newItem = {
        id: Date.now(),
        ...formData,
        quantity: parseFloat(formData.quantity),
        pricePerUnit: parseFloat(formData.pricePerUnit || 0),
        lastUpdated: today
      };
      setItems([...items, newItem]);
    }

    setShowModal(false);
    setFormData({ name: '', quantity: '', unit: 'kg', pricePerUnit: '' });
    setEditingItem(null);
  };

  const [userData] = useState(() => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  });

  const handleDownload = () => {
    const exportData = {
      exportedAt: new Date().toISOString(),
      totalStockValue,
      currentStock,
      todayUsageTotal,
      lowStockItemsCount: lowStockItems.length,
      items: items.map(item => ({
        ...item,
        totalValue: item.quantity * (item.pricePerUnit || 0)
      })),
      lowStockItems
    };
    downloadAsJSON(exportData, `inventory-${getCurrentDate()}.json`);
  };

  return (
    <>
      <Header title="Inventory Management" userName={userData?.name} userRole={userData?.role} onDownload={handleDownload} />
      <div className="inventory-stats-grid">
        <StatCard
          title="Total Stock Value"
          value={`₹${totalStockValue.toLocaleString()}`}
          icon="💰"
          color="purple"
          subtitle="Total inventory worth"
        />
        <StatCard
          title="Current Stock"
          value={currentStock.toLocaleString()}
          icon="📦"
          color="blue"
          subtitle="Total units"
        />
        <StatCard
          title="Today's Usage"
          value={todayUsageTotal}
          icon="📊"
          color="green"
          subtitle="Total units used"
        />
        <StatCard
          title="Low Stock Alerts"
          value={lowStockItems.length}
          icon="⚠️"
          color="red"
          subtitle="Items below threshold"
        />
      </div>

        <div className="inventory-header">
          <h2>Inventory Items</h2>
          <button className="add-item-btn" onClick={handleAdd}>
            + Add Item
          </button>
        </div>

        {lowStockItems.length > 0 && (
          <div className="low-stock-warning">
            <div className="warning-header">
              <div className="warning-icon">⚠️</div>
              <div className="warning-content">
                <h3 className="warning-title">Critical Stock Alert</h3>
                <p className="warning-description">
                  {lowStockItems.length} item{lowStockItems.length !== 1 ? 's' : ''} require immediate attention
                </p>
              </div>
            </div>
            <div className="warning-items">
              {lowStockItems.map(item => (
                <div key={item.id} className="warning-item">
                  <span className="item-name">{item.name}</span>
                  <span className="item-quantity">{item.quantity} {item.unit}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="table-container">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Quantity</th>
                <th>Unit</th>
                <th>Unit Price</th>
                <th>Total Value</th>
                <th>Status</th>
                <th>Last Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedItems.map(item => {
                const stockInfo = getStockStatus(item);
                const totalValue = (item.quantity * (item.pricePerUnit || 0)).toLocaleString();
                return (
                  <tr key={item.id}>
                    <td className="item-name">{item.name}</td>
                    <td className={`item-quantity ${stockInfo.status === 'LOW' ? 'low' : ''}`}>
                      {item.quantity.toLocaleString()}
                    </td>
                    <td>{item.unit}</td>
                    <td>₹{item.pricePerUnit?.toLocaleString() || '0'}</td>
                    <td className="total-value">₹{totalValue}</td>
                    <td>
                      <span className={`status-badge ${stockInfo.color}`}>
                        {stockInfo.status}
                      </span>
                    </td>
                    <td>{formatDateDisplay(item.lastUpdated)}</td>
                    <td className="actions">
                      <button className="edit-btn" onClick={() => handleEdit(item)}>
                        ✏️ Edit
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(item.id)}>
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards Layout */}
        <div className="mobile-cards-container">
          {sortedItems.map(item => {
            const stockInfo = getStockStatus(item);
            const totalValue = (item.quantity * (item.pricePerUnit || 0)).toLocaleString();
            return (
              <div key={item.id} className="inventory-card">
                <div className="card-header">
                  <h4 className="card-title">{item.name}</h4>
                  <span className={`status-badge ${stockInfo.color}`}>
                    {stockInfo.status}
                  </span>
                </div>
                <div className="card-content">
                  <div className="card-row">
                    <span className="card-label">Quantity:</span>
                    <span className={`card-value ${stockInfo.status === 'LOW' ? 'low' : ''}`}>
                      {item.quantity.toLocaleString()} {item.unit}
                    </span>
                  </div>
                  <div className="card-row">
                    <span className="card-label">Total Value:</span>
                    <span className="card-value total-value">₹{totalValue}</span>
                  </div>
                  <div className="card-row secondary">
                    <span className="card-label">Updated:</span>
                    <span className="card-value secondary">{formatDateDisplay(item.lastUpdated)}</span>
                  </div>
                </div>
                <div className="card-actions">
                  <button className="edit-btn" onClick={() => handleEdit(item)}>
                    ✏️ Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(item.id)}>
                    🗑️ Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>{editingItem ? 'Update Item' : 'Add New Item'}</h3>
                <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
              </div>
              <form onSubmit={handleSubmit} className="add-item-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Item Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      placeholder="Enter item name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Unit</label>
                    <select
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    >
                      {units.map(unit => (
                        <option key={unit} value={unit}>{unit}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Quantity</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      required
                      placeholder="Enter quantity"
                      min="0"
                    />
                  </div>
                  <div className="form-group">
                    <label>Price Per Unit (₹)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.pricePerUnit || ''}
                      onChange={(e) => setFormData({ ...formData, pricePerUnit: e.target.value })}
                      placeholder="Enter price per unit"
                      min="0"
                    />
                  </div>
                </div>
                <div className="modal-actions">
                  <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="primary-btn">
                    {editingItem ? 'Update' : 'Add'} Item
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
    </>
  );
};

export default Inventory;
