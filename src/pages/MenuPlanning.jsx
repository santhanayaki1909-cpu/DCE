import { useState } from 'react';
import Header from '../components/Header';
import { downloadAsJSON, getCurrentDate } from '../utils/download';
import './MenuPlanning.css';

const MenuPlanning = () => {
  const userData = (() => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  })();
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const meals = ['Breakfast', 'Lunch', 'Dinner'];

  const [menuData, setMenuData] = useState(() => {
    const initialData = {
      Monday: {
        Breakfast: ['Idli', 'Sambar', 'Coconut Chutney', 'Vada'],
        Lunch: ['Rice', 'Sambar', 'Rasam', 'Mixed Vegetable Curry', 'Raita', 'Papad'],
        Dinner: ['Chapati', 'Dal Tadka', 'Aloo Gobi', 'Salad']
      },
      Tuesday: {
        Breakfast: ['Dosa', 'Sambar', 'Tomato Chutney', 'Pongal'],
        Lunch: ['Rice', 'Dal', 'Vegetable Kootu', 'Poriyal', 'Curd', 'Pickle'],
        Dinner: ['Parotta', 'Chicken Curry', 'Onion Salad', 'Rasam']
      },
      Wednesday: {
        Breakfast: ['Poori', 'Potato Masala', 'Upma', 'Banana'],
        Lunch: ['Rice', 'Sambar', 'Dal Fry', 'Bhindi Masala', 'Raita', 'Papad'],
        Dinner: ['Idiyappam', 'Vegetable Stew', 'Appam', 'Coconut Milk']
      },
      Thursday: {
        Breakfast: ['Rava Idli', 'Sambar', 'Kara Chutney', 'Semiya'],
        Lunch: ['Rice', 'Rasam', 'Dal Tadka', 'Cabbage Poriyal', 'Curd', 'Pickle'],
        Dinner: ['Chapati', 'Paneer Butter Masala', 'Jeera Rice', 'Salad']
      },
      Friday: {
        Breakfast: ['Poha', 'Upma', 'Vada', 'Tea'],
        Lunch: ['Rice', 'Sambar', 'Mixed Vegetable', 'Raita', 'Papad', 'Banana'],
        Dinner: ['Dosa', 'Sambar', 'Chicken Masala', 'Coconut Chutney']
      },
      Saturday: {
        Breakfast: ['Appam', 'Stew', 'Puttu', 'Banana'],
        Lunch: ['Rice', 'Dal', 'Aloo Gobi', 'Rasam', 'Curd', 'Pickle'],
        Dinner: ['Naan', 'Dal Makhani', 'Mixed Sabzi', 'Salad']
      },
      Sunday: {
        Breakfast: ['Idli', 'Sambar', 'Chutney', 'Vada', 'Pongal'],
        Lunch: ['Rice', 'Sambar', 'Rasam', 'Vegetable Curry', 'Raita', 'Papad', 'Sweet'],
        Dinner: ['Chapati', 'Dal', 'Sabzi', 'Salad', 'Rice']
      }
    };
    return initialData;
  });

  const [editingCell, setEditingCell] = useState(null);
  const [editValue, setEditValue] = useState('');

  const handleCellClick = (day, meal) => {
    const currentValue = menuData[day][meal].join(', ');
    setEditingCell({ day, meal });
    setEditValue(currentValue);
  };

  const handleCellSave = () => {
    if (editingCell) {
      const items = editValue.split(',').map(item => item.trim()).filter(item => item);
      setMenuData(prev => ({
        ...prev,
        [editingCell.day]: {
          ...prev[editingCell.day],
          [editingCell.meal]: items
        }
      }));
      setEditingCell(null);
      setEditValue('');
    }
  };

  const handleCellCancel = () => {
    setEditingCell(null);
    setEditValue('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleCellSave();
    } else if (e.key === 'Escape') {
      handleCellCancel();
    }
  };

  const addItem = (day, meal) => {
    const newItems = [...menuData[day][meal], 'New Item'];
    setMenuData(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [meal]: newItems
      }
    }));
  };

  const removeItem = (day, meal, index) => {
    const newItems = menuData[day][meal].filter((_, i) => i !== index);
    setMenuData(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [meal]: newItems
      }
    }));
  };

  return (
    <>
      <Header 
        title="Menu Planning" 
        userName={userData?.name} 
        userRole={userData?.role}
        onDownload={() => {
          const exportData = {
            exportedAt: new Date().toISOString(),
            menuPlan: menuData,
            daysOfWeek,
            meals
          };
          downloadAsJSON(exportData, `menu-plan-${getCurrentDate()}.json`);
        }}
      />
        <div className="menu-planning-header">
          <h2>Weekly Menu Plan</h2>
          <p>Click on any meal cell to edit. Separate items with commas.</p>
        </div>

        {/* Desktop Table View */}
        <div className="desktop-view">
          <div className="table-container">
            <table className="menu-table">
              <thead>
                <tr>
                  <th>Day</th>
                  <th>Breakfast 🌅</th>
                  <th>Lunch ☀️</th>
                  <th>Dinner 🌙</th>
                </tr>
              </thead>
              <tbody>
                {daysOfWeek.map(day => (
                  <tr key={day}>
                    <td className="day-cell">{day}</td>
                    {meals.map(meal => (
                      <td key={meal} className="meal-cell">
                        {editingCell?.day === day && editingCell?.meal === meal ? (
                          <div className="editing-cell">
                            <input
                              type="text"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              onBlur={handleCellSave}
                              onKeyDown={handleKeyPress}
                              autoFocus
                              className="edit-input"
                              placeholder="Enter items separated by commas"
                            />
                            <div className="edit-actions">
                              <button className="save-btn-small" onClick={handleCellSave}>
                                ✓ Save
                              </button>
                              <button className="cancel-btn-small" onClick={handleCellCancel}>
                                ✕ Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div
                            className="meal-content"
                            onClick={() => handleCellClick(day, meal)}
                          >
                            <div className="meal-items">
                              {menuData[day][meal].length > 0 ? (
                                menuData[day][meal].map((item, index) => (
                                  <div key={index} className="meal-item">
                                    <span>{item}</span>
                                    <button
                                      className="remove-item-btn"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        removeItem(day, meal, index);
                                      }}
                                    >
                                      ×
                                    </button>
                                  </div>
                                ))
                              ) : (
                                <span className="empty-meal">Click to add items</span>
                              )}
                            </div>
                            <button
                              className="add-item-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                addItem(day, meal);
                              }}
                            >
                              + Add Item
                            </button>
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="mobile-view">
          <div className="menu-cards-grid">
            {daysOfWeek.map(day => (
              <div key={day} className="day-card">
                <div className="day-card-header">
                  <h3 className="day-title">{day}</h3>
                  <div className="day-icon-wrapper">
                    <span className="day-icon">📅</span>
                  </div>
                </div>
                <div className="day-meals">
                  {meals.map(meal => (
                    <div key={meal} className="meal-card">
                      <div className="meal-card-header">
                        <div className="meal-icon-wrapper">
                          {meal === 'Breakfast' && <span className="meal-icon">🌅</span>}
                          {meal === 'Lunch' && <span className="meal-icon">☀️</span>}
                          {meal === 'Dinner' && <span className="meal-icon">🌙</span>}
                        </div>
                        <h4 className="meal-title">{meal}</h4>
                      </div>
                      <div className="meal-card-content">
                        {editingCell?.day === day && editingCell?.meal === meal ? (
                          <div className="editing-cell-mobile">
                            <input
                              type="text"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              onBlur={handleCellSave}
                              onKeyDown={handleKeyPress}
                              autoFocus
                              className="edit-input-mobile"
                              placeholder="Enter items separated by commas"
                            />
                            <div className="edit-actions-mobile">
                              <button className="save-btn-small" onClick={handleCellSave}>
                                ✓ Save
                              </button>
                              <button className="cancel-btn-small" onClick={handleCellCancel}>
                                ✕ Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div
                            className="meal-items-mobile"
                            onClick={() => handleCellClick(day, meal)}
                          >
                            {menuData[day][meal].length > 0 ? (
                              <div className="meal-list">
                                {menuData[day][meal].map((item, index) => (
                                  <div key={index} className="meal-item-mobile">
                                    <span className="item-text">{item}</span>
                                    <button
                                      className="remove-item-btn-mobile"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        removeItem(day, meal, index);
                                      }}
                                    >
                                      ×
                                    </button>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="empty-meal-mobile">
                                <span className="empty-icon">➕</span>
                                <span>Click to add items</span>
                              </div>
                            )}
                          </div>
                        )}
                        <button
                          className="add-item-btn-mobile"
                          onClick={(e) => {
                            e.stopPropagation();
                            addItem(day, meal);
                          }}
                        >
                          + Add Item
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="menu-actions">
          <button className="save-menu-btn" onClick={() => {
            localStorage.setItem('menuPlan', JSON.stringify(menuData));
            alert('Menu plan saved successfully!');
          }}>
            Save Menu Plan
          </button>
          <button className="reset-menu-btn" onClick={() => {
            if (window.confirm('Are you sure you want to reset the menu plan to default?')) {
              const defaultData = {};
              daysOfWeek.forEach(day => {
                defaultData[day] = {
                  Breakfast: ['Idli', 'Sambar', 'Chutney'],
                  Lunch: ['Rice', 'Dal', 'Curry', 'Raita'],
                  Dinner: ['Chapati', 'Dal', 'Sabzi', 'Salad']
                };
              });
              setMenuData(defaultData);
              alert('Menu plan reset to default!');
            }
          }}>
            Reset to Default
          </button>
          <button className="print-menu-btn" onClick={() => window.print()}>
            Print Menu
          </button>
        </div>
    </>
  );
};

export default MenuPlanning;
