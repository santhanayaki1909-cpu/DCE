import React, { useState, useEffect } from "react";
import Header from '../components/Header';
import './Reports.css';

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import {
  TrendingUp,
  TrendingDown,
  Minus,
  Download,
  Sun,
  Moon,
  AlertTriangle,
  CheckCircle,
  DollarSign,
  Package,
  Activity,
  Target,
} from "lucide-react";


// Mock Data
const dailyData = [
  { date: "Mon", stockUsage: 450, expense: 12000, consumption: 420, wastage: 30, efficiency: 93 },
  { date: "Tue", stockUsage: 480, expense: 13500, consumption: 450, wastage: 30, efficiency: 94 },
  { date: "Wed", stockUsage: 520, expense: 14200, consumption: 485, wastage: 35, efficiency: 93 },
  { date: "Thu", stockUsage: 490, expense: 13800, consumption: 460, wastage: 30, efficiency: 94 },
  { date: "Fri", stockUsage: 550, expense: 15500, consumption: 510, wastage: 40, efficiency: 93 },
  { date: "Sat", stockUsage: 620, expense: 17800, consumption: 580, wastage: 40, efficiency: 94 },
  { date: "Sun", stockUsage: 580, expense: 16500, consumption: 545, wastage: 35, efficiency: 94 },
];

const weeklyData = [
  { date: "Week 1", stockUsage: 3200, expense: 89000, consumption: 3000, wastage: 200, efficiency: 94 },
  { date: "Week 2", stockUsage: 3350, expense: 92500, consumption: 3150, wastage: 200, efficiency: 94 },
  { date: "Week 3", stockUsage: 3180, expense: 88200, consumption: 2980, wastage: 200, efficiency: 94 },
  { date: "Week 4", stockUsage: 3420, expense: 95800, consumption: 3200, wastage: 220, efficiency: 94 },
];

const monthlyData = [
  { date: "Jan", stockUsage: 13500, expense: 375000, consumption: 12700, wastage: 800, efficiency: 94 },
  { date: "Feb", stockUsage: 12800, expense: 355000, consumption: 12100, wastage: 700, efficiency: 95 },
  { date: "Mar", stockUsage: 14200, expense: 392000, consumption: 13350, wastage: 850, efficiency: 94 },
  { date: "Apr", stockUsage: 13900, expense: 385000, consumption: 13100, wastage: 800, efficiency: 94 },
  { date: "May", stockUsage: 14500, expense: 402000, consumption: 13650, wastage: 850, efficiency: 94 },
  { date: "Jun", stockUsage: 15200, expense: 421000, consumption: 14300, wastage: 900, efficiency: 94 },
];

const detailedStockData = [
  { date: "2026-01-20", itemName: "Tomatoes", usedQty: 45, wastedQty: 5, costImpact: 850 },
  { date: "2026-01-20", itemName: "Chicken Breast", usedQty: 30, wastedQty: 2, costImpact: 1200 },
  { date: "2026-01-20", itemName: "Rice", usedQty: 80, wastedQty: 3, costImpact: 420 },
  { date: "2026-01-19", itemName: "Onions", usedQty: 40, wastedQty: 4, costImpact: 320 },
  { date: "2026-01-19", itemName: "Potatoes", usedQty: 55, wastedQty: 5, costImpact: 275 },
  { date: "2026-01-19", itemName: "Cooking Oil", usedQty: 25, wastedQty: 1, costImpact: 450 },
  { date: "2026-01-18", itemName: "Lettuce", usedQty: 35, wastedQty: 6, costImpact: 540 },
  { date: "2026-01-18", itemName: "Cheese", usedQty: 20, wastedQty: 2, costImpact: 800 },
  { date: "2026-01-18", itemName: "Beef", usedQty: 28, wastedQty: 3, costImpact: 1650 },
  { date: "2026-01-17", itemName: "Milk", usedQty: 50, wastedQty: 4, costImpact: 320 },
];

const violetColors = ["#667eea", "#764ba2", "#a855f7", "#9333ea", "#7c3aed"];

const Reports = () => {
  const [theme, setTheme] = useState("light");
  const [selectedRange, setSelectedRange] = useState("day");
  const [userData, setUserData] = useState(null);
  const [currentData, setCurrentData] = useState(dailyData);

  useEffect(() => {
    const storedUser = localStorage.getItem("userData");
    if (storedUser) {
      try {
        setUserData(JSON.parse(storedUser));
      } catch (e) {
        setUserData({ name: "Admin User", role: "Administrator" });
      }
    } else {
      setUserData({ name: "Admin User", role: "Administrator" });
    }
  }, []);

  useEffect(() => {
    switch (selectedRange) {
      case "day":
        setCurrentData(dailyData);
        break;
      case "week":
        setCurrentData(weeklyData);
        break;
      case "month":
        setCurrentData(monthlyData);
        break;
      default:
        setCurrentData(dailyData);
    }
  }, [selectedRange]);

  const calculateKPIs = () => {
    const totalStockUsage = currentData.reduce((sum, item) => sum + item.stockUsage, 0);
    const totalExpense = currentData.reduce((sum, item) => sum + item.expense, 0);
    const totalConsumption = currentData.reduce((sum, item) => sum + item.consumption, 0);
    const totalWastage = currentData.reduce((sum, item) => sum + item.wastage, 0);
    const avgEfficiency =
      currentData.reduce((sum, item) => sum + item.efficiency, 0) / currentData.length;

    return {
      totalStockUsage,
      totalExpense,
      totalConsumption,
      totalWastage,
      menuEfficiency: avgEfficiency.toFixed(1),
    };
  };

  const kpis = calculateKPIs();

  const exportData = () => {
    const exportObject = {
      exportDate: new Date().toISOString(),
      selectedRange,
      kpis,
      chartData: currentData,
      aiInsights: [
        {
          title: "Wastage Reduction Opportunity",
          metric: "₹15,240",
          trend: "up",
          impact: "₹15,240 potential savings",
        },
        {
          title: "Peak Usage Optimization",
          metric: "18%",
          trend: "stable",
          impact: "Optimize weekend inventory",
        },
        {
          title: "Expense Efficiency",
          metric: "94%",
          trend: "up",
          impact: "Above industry average",
        },
        {
          title: "Stock Turnover Rate",
          metric: "8.2 days",
          trend: "down",
          impact: "Excellent freshness score",
        },
      ],
      detailedStockData,
    };

    const dataStr = JSON.stringify(exportObject, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `reports-${selectedRange}-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case "down":
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <Minus className="w-4 h-4 text-gray-500" />;
    }
  };

  const pieData = [
    { name: "Excellent (>95%)", value: 25 },
    { name: "Good (90-95%)", value: 45 },
    { name: "Fair (85-90%)", value: 20 },
    { name: "Poor (<85%)", value: 10 },
  ];

  const containerClass = theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900";
  const cardClass = theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200";
  const textSecondary = theme === "dark" ? "text-gray-400" : "text-gray-600";

  return (
    <>
      <Header 
        title="Reports & Analysis" 
        userName={userData?.name} 
        userRole={userData?.role}
        onDownload={exportData}
      />

      <div className="reports-container">
        {/* Date Filter Section */}
        <div className="date-filter-section">
          <div className="filter-buttons">
            {["day", "week", "month"].map((range) => (
              <button
                key={range}
                onClick={() => setSelectedRange(range)}
                className={`filter-btn violet-active ${selectedRange === range ? 'active' : ''}`}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
        </div>
        {/* Executive Summary KPIs */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-header">
              <Package className="kpi-icon" />
              <div className="kpi-trend">
                <TrendingUp className="w-4 h-4" />
                <span>+12%</span>
              </div>
            </div>
            <div className="kpi-content">
              <p className="kpi-label">Total Stock Usage</p>
              <p className="kpi-value">{kpis.totalStockUsage.toLocaleString()}</p>
              <div className="kpi-sparkline">
                <div className="sparkline-bar" style={{width: '68%'}}></div>
              </div>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-header">
              <DollarSign className="kpi-icon" />
              <div className="kpi-trend positive">
                <TrendingUp className="w-4 h-4" />
                <span>Optimized</span>
              </div>
            </div>
            <div className="kpi-content">
              <p className="kpi-label">Total Expense</p>
              <p className="kpi-value">₹{kpis.totalExpense.toLocaleString()}</p>
              <div className="kpi-sparkline">
                <div className="sparkline-bar" style={{width: '82%'}}></div>
              </div>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-header">
              <Activity className="kpi-icon" />
              <div className="kpi-trend positive">
                <TrendingUp className="w-4 h-4" />
                <span>Healthy</span>
              </div>
            </div>
            <div className="kpi-content">
              <p className="kpi-label">Total Consumption</p>
              <p className="kpi-value">{kpis.totalConsumption.toLocaleString()}</p>
              <div className="kpi-sparkline">
                <div className="sparkline-bar" style={{width: '75%'}}></div>
              </div>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-header">
              <AlertTriangle className="kpi-icon" />
              <div className="kpi-trend negative">
                <TrendingDown className="w-4 h-4" />
                <span>Attention</span>
              </div>
            </div>
            <div className="kpi-content">
              <p className="kpi-label">Total Wastage</p>
              <p className="kpi-value">{kpis.totalWastage.toLocaleString()}</p>
              <div className="kpi-sparkline">
                <div className="sparkline-bar danger" style={{width: '45%'}}></div>
              </div>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-header">
              <Target className="kpi-icon" />
              <div className="kpi-trend positive">
                <TrendingUp className="w-4 h-4" />
                <span>Excellent</span>
              </div>
            </div>
            <div className="kpi-content">
              <p className="kpi-label">Menu Efficiency</p>
              <p className="kpi-value">{kpis.menuEfficiency}%</p>
              <div className="kpi-sparkline">
                <div className="sparkline-bar success" style={{width: '94%'}}></div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Insights & Recommendations */}
        <div className="ai-insights-section premium">
          <div className="ai-header enhanced">
            <div className="ai-icon-wrapper enhanced">
              <Activity className="ai-icon enhanced" />
              <div className="ai-glow"></div>
            </div>
            <div className="ai-title-section">
              <h2 className="ai-main-title">AI Insights & Recommendations</h2>
              <p className="ai-subtitle">Intelligent analysis powered by advanced machine learning algorithms</p>
              <div className="ai-stats">
                <div className="ai-stat">
                  <span className="stat-value">94%</span>
                  <span className="stat-label">Accuracy</span>
                </div>
                <div className="ai-stat">
                  <span className="stat-value">24/7</span>
                  <span className="stat-label">Monitoring</span>
                </div>
                <div className="ai-stat">
                  <span className="stat-value">15K</span>
                  <span className="stat-label">Saved</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="insights-grid enhanced">
            <div className="insight-card premium critical">
              <div className="insight-header">
                <div className="insight-icon-wrapper critical">
                  <AlertTriangle className="insight-icon" />
                  <div className="icon-pulse"></div>
                </div>
                <div className="insight-meta">
                  <h3 className="insight-title">Wastage Reduction Opportunity</h3>
                  <span className="insight-badge critical">Critical Alert</span>
                </div>
              </div>
              <div className="insight-content">
                <div className="insight-metric">
                  <span className="metric-value">₹15,240</span>
                  <span className="metric-label">Potential Monthly Savings</span>
                </div>
                <div className="insight-progress">
                  <div className="progress-bar">
                    <div className="progress-fill critical" style={{width: '68%'}}></div>
                  </div>
                  <span className="progress-text">68% optimization potential available</span>
                </div>
                <div className="insight-actions">
                  <button className="action-btn violet-primary active">Take Action</button>
                  <button className="action-btn violet-secondary">View Details</button>
                </div>
                <p className="insight-recommendation">
                  <strong>AI Recommendation:</strong> Implement portion control for high-wastage items like lettuce and tomatoes to reduce monthly waste by up to 40%.
                </p>
              </div>
            </div>

            <div className="insight-card premium optimization">
              <div className="insight-header">
                <div className="insight-icon-wrapper optimization">
                  <Activity className="insight-icon" />
                  <div className="icon-pulse"></div>
                </div>
                <div className="insight-meta">
                  <h3 className="insight-title">Peak Usage Optimization</h3>
                  <span className="insight-badge optimization">Optimization</span>
                </div>
              </div>
              <div className="insight-content">
                <div className="insight-metric">
                  <span className="metric-value">18%</span>
                  <span className="metric-label">Weekend Increase</span>
                </div>
                <div className="insight-progress">
                  <div className="progress-bar">
                    <div className="progress-fill optimization" style={{width: '82%'}}></div>
                  </div>
                  <span className="progress-text">82% efficiency achievable</span>
                </div>
                <div className="insight-actions">
                  <button className="action-btn violet-primary active">Optimize</button>
                  <button className="action-btn violet-secondary">Schedule</button>
                </div>
                <p className="insight-recommendation">
                  <strong>AI Analysis:</strong> Weekend inventory levels are 18% higher than weekday average. Optimize planning accordingly.
                </p>
              </div>
            </div>

            <div className="insight-card premium success">
              <div className="insight-header">
                <div className="insight-icon-wrapper success">
                  <CheckCircle className="insight-icon" />
                  <div className="icon-pulse"></div>
                </div>
                <div className="insight-meta">
                  <h3 className="insight-title">Expense Efficiency</h3>
                  <span className="insight-badge success">Excellent</span>
                </div>
              </div>
              <div className="insight-content">
                <div className="insight-metric">
                  <span className="metric-value">94%</span>
                  <span className="metric-label">Efficiency Rate</span>
                </div>
                <div className="insight-progress">
                  <div className="progress-bar">
                    <div className="progress-fill success" style={{width: '94%'}}></div>
                  </div>
                  <span className="progress-text">Above industry average (91%)</span>
                </div>
                <div className="insight-actions">
                  <button className="action-btn violet-primary active">Maintain</button>
                  <button className="action-btn violet-secondary">Report</button>
                </div>
                <p className="insight-recommendation">
                  <strong>AI Assessment:</strong> Current expense efficiency is excellent and above industry benchmarks.
                </p>
              </div>
            </div>

            <div className="insight-card premium optimal">
              <div className="insight-header">
                <div className="insight-icon-wrapper optimal">
                  <Target className="insight-icon" />
                  <div className="icon-pulse"></div>
                </div>
                <div className="insight-meta">
                  <h3 className="insight-title">Stock Turnover Rate</h3>
                  <span className="insight-badge optimal">Optimal</span>
                </div>
              </div>
              <div className="insight-content">
                <div className="insight-metric">
                  <span className="metric-value">8.2</span>
                  <span className="metric-label">Days Turnover</span>
                </div>
                <div className="insight-progress">
                  <div className="progress-bar">
                    <div className="progress-fill optimal" style={{width: '88%'}}></div>
                  </div>
                  <span className="progress-text">Excellent freshness score maintained</span>
                </div>
                <div className="insight-actions">
                  <button className="action-btn violet-primary active">Track</button>
                  <button className="action-btn violet-secondary">Settings</button>
                </div>
                <p className="insight-recommendation">
                  <strong>AI Insight:</strong> Turnover rate ensures freshness and minimizes spoilage effectively.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Overall Performance Dashboard */}
        <div className="performance-section">
          <h2 className="section-title">Overall Performance Insights</h2>
          <div className="performance-grid">
            <div className="performance-card">
              <div className="performance-header">
                <Target className="performance-icon" />
                <h3>Best Efficiency</h3>
              </div>
              <div className="circular-progress">
                <div className="progress-ring" style={{
                  background: `conic-gradient(#667eea 0% ${kpis.menuEfficiency}%, #e5e7eb ${kpis.menuEfficiency}% 100%)`
                }}>
                  <div className="progress-inner">
                    <span className="progress-value">{kpis.menuEfficiency}%</span>
                  </div>
                </div>
              </div>
              <p className="performance-description">Menu optimization score</p>
            </div>

            <div className="performance-card">
              <div className="performance-header">
                <AlertTriangle className="performance-icon" />
                <h3>Wastage Alert</h3>
              </div>
              <div className="circular-progress">
                <div className="progress-ring" style={{
                  background: `conic-gradient(#ef4444 0% ${((kpis.totalWastage / kpis.totalStockUsage) * 100).toFixed(0)}%, #e5e7eb ${((kpis.totalWastage / kpis.totalStockUsage) * 100).toFixed(0)}% 100%)`
                }}>
                  <div className="progress-inner">
                    <span className="progress-value">
                      {((kpis.totalWastage / kpis.totalStockUsage) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
              <p className="performance-description">Reduce waste target</p>
            </div>

            <div className="performance-card">
              <div className="performance-header">
                <DollarSign className="performance-icon" />
                <h3>Savings Potential</h3>
              </div>
              <div className="circular-progress">
                <div className="progress-ring" style={{
                  background: "conic-gradient(#10b981 0% 72%, #e5e7eb 72% 100%)"
                }}>
                  <div className="progress-inner">
                    <span className="progress-value">₹15K</span>
                  </div>
                </div>
              </div>
              <p className="performance-description">Monthly optimization</p>
            </div>
          </div>
        </div>

        {/* Detailed Stock Usage Report */}
        <div className="stock-report-section enhanced">
          <h2 className="section-title">Detailed Stock Usage Report</h2>
          
          {/* Desktop Table View */}
          <div className="desktop-view">
            <div className="table-container enhanced">
              <table className="stock-report-table enhanced">
                <thead>
                  <tr>
                    <th className="violet-header">Date</th>
                    <th className="violet-header">Item Name</th>
                    <th className="violet-header">Used Quantity</th>
                    <th className="violet-header">Wasted Quantity</th>
                    <th className="violet-header">Cost Impact (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {detailedStockData.map((item, index) => (
                    <tr key={index} className="violet-row">
                      <td className="violet-cell date-cell">{item.date}</td>
                      <td className="violet-cell item-name-cell">{item.itemName}</td>
                      <td className="violet-cell quantity-cell used">{item.usedQty}</td>
                      <td className="violet-cell quantity-cell wasted">{item.wastedQty}</td>
                      <td className="violet-cell cost-cell">₹{item.costImpact.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Mobile Card View */}
          <div className="mobile-view">
            <div className="stock-cards-grid">
              {detailedStockData.map((item, index) => (
                <div key={index} className="stock-card">
                  <div className="stock-card-header">
                    <div className="stock-item-info">
                      <h4 className="stock-item-name">{item.itemName}</h4>
                      <span className="stock-date">{item.date}</span>
                    </div>
                    <div className="stock-cost-badge">
                      <span className="cost-value">₹{item.costImpact.toLocaleString()}</span>
                      <span className="cost-label">Cost Impact</span>
                    </div>
                  </div>
                  <div className="stock-card-body">
                    <div className="stock-metric">
                      <div className="metric-icon used">
                        <Package className="w-4 h-4" />
                      </div>
                      <div className="metric-details">
                        <span className="metric-value">{item.usedQty}</span>
                        <span className="metric-label">Used Quantity</span>
                      </div>
                    </div>
                    <div className="stock-metric">
                      <div className="metric-icon wasted">
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                      <div className="metric-details">
                        <span className="metric-value">{item.wastedQty}</span>
                        <span className="metric-label">Wasted Quantity</span>
                      </div>
                    </div>
                  </div>
                  <div className="stock-card-footer">
                    <div className="efficiency-indicator">
                      <div className="efficiency-bar">
                        <div 
                          className="efficiency-fill" 
                          style={{
                            width: `${((item.usedQty / (item.usedQty + item.wastedQty)) * 100).toFixed(0)}%`,
                            backgroundColor: ((item.usedQty / (item.usedQty + item.wastedQty)) * 100) > 80 ? '#10b981' : '#f59e0b'
                          }}
                        ></div>
                      </div>
                      <span className="efficiency-text">
                        {((item.usedQty / (item.usedQty + item.wastedQty)) * 100).toFixed(1)}% Efficient
                      </span>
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

export default Reports;
