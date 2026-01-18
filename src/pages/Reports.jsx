import { useState, useEffect } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import "./Reports.css";

// ===== PROFESSIONAL ANALYTICS DATA =====
const dailyData = [
  { date: "2024-01-15", stockUsage: 120, expense: 6500, consumption: 320, wastage: 15, efficiency: 92 },
  { date: "2024-01-16", stockUsage: 135, expense: 7200, consumption: 350, wastage: 18, efficiency: 88 },
  { date: "2024-01-17", stockUsage: 128, expense: 6800, consumption: 330, wastage: 12, efficiency: 95 },
  { date: "2024-01-18", stockUsage: 142, expense: 7500, consumption: 380, wastage: 22, efficiency: 85 },
  { date: "2024-01-19", stockUsage: 138, expense: 7100, consumption: 360, wastage: 16, efficiency: 90 },
  { date: "2024-01-20", stockUsage: 145, expense: 7800, consumption: 390, wastage: 20, efficiency: 87 },
  { date: "2024-01-21", stockUsage: 152, expense: 8200, consumption: 410, wastage: 25, efficiency: 83 }
];

const weeklyData = [
  { date: "Week 1", stockUsage: 850, expense: 45000, consumption: 2200, wastage: 95, efficiency: 89 },
  { date: "Week 2", stockUsage: 920, expense: 48500, consumption: 2350, wastage: 88, efficiency: 91 },
  { date: "Week 3", stockUsage: 880, expense: 46200, consumption: 2280, wastage: 102, efficiency: 87 },
  { date: "Week 4", stockUsage: 950, expense: 49800, consumption: 2420, wastage: 78, efficiency: 93 }
];

const monthlyData = [
  { date: "Jan", stockUsage: 3200, expense: 165000, consumption: 8200, wastage: 320, efficiency: 88 },
  { date: "Feb", stockUsage: 3450, expense: 178000, consumption: 8500, wastage: 285, efficiency: 92 },
  { date: "Mar", stockUsage: 3380, expense: 172000, consumption: 8350, wastage: 298, efficiency: 90 },
  { date: "Apr", stockUsage: 3620, expense: 185000, consumption: 8700, wastage: 265, efficiency: 95 },
  { date: "May", stockUsage: 3580, expense: 182000, consumption: 8620, wastage: 275, efficiency: 93 },
  { date: "Jun", stockUsage: 3750, expense: 192000, consumption: 8850, wastage: 252, efficiency: 96 }
];

// Menu efficiency data for pie chart
const menuEfficiencyData = [
  { name: "Breakfast", value: 92, fill: "#10b981" },
  { name: "Lunch", value: 88, fill: "#3b82f6" },
  { name: "Dinner", value: 85, fill: "#f59e0b" }
];

// Consumption vs Wastage data (calculated from current range)
const getConsumptionWastageData = (data) => {
  if (data.length === 0) return [];
  const latest = data[data.length - 1];
  return [
    { meal: "Breakfast", consumed: Math.round(latest.consumption * 0.35), wasted: Math.round(latest.wastage * 0.4) },
    { meal: "Lunch", consumed: Math.round(latest.consumption * 0.45), wasted: Math.round(latest.wastage * 0.4) },
    { meal: "Dinner", consumed: Math.round(latest.consumption * 0.2), wasted: Math.round(latest.wastage * 0.2) }
  ];
};

// AI Insights data with visual metrics
const aiInsights = [
  {
    type: "warning",
    title: "High Lunch Wastage",
    description: "Lunch wastage is high on Mondays - consider reducing portion sizes by 8%",
    metric: 15,
    trend: "up",
    icon: "⚠️",
    color: "#ef4444",
    recommendation: "Reduce portions by 8%",
    impact: "Save ₹2,400/week"
  },
  {
    type: "trend",
    title: "Rice Usage Increasing",
    description: "Rice usage is increasing week by week - monitor inventory levels closely",
    metric: 12,
    trend: "up",
    icon: "📈",
    color: "#f59e0b",
    recommendation: "Monitor inventory",
    impact: "15% cost increase"
  },
  {
    type: "suggestion",
    title: "Dinner Optimization",
    description: "Reduce dinner production by 8% to minimize waste and optimize costs",
    metric: 8,
    trend: "down",
    icon: "💡",
    color: "#10b981",
    recommendation: "Reduce production",
    impact: "Save ₹3,200/week"
  },
  {
    type: "success",
    title: "Breakfast Excellence",
    description: "Breakfast efficiency is excellent at 92% - maintain current process",
    metric: 92,
    trend: "stable",
    icon: "✅",
    color: "#10b981",
    recommendation: "Maintain process",
    impact: "Optimal performance"
  },
  {
    type: "target",
    title: "Bulk Purchasing",
    description: "Consider bulk purchasing for vegetables to reduce costs by 15%",
    metric: 15,
    trend: "down",
    icon: "🎯",
    color: "#3b82f6",
    recommendation: "Bulk purchase",
    impact: "Save ₹8,500/month"
  },
  {
    type: "analysis",
    title: "Overall Improvement",
    description: "Overall menu efficiency improved by 3% compared to last month",
    metric: 3,
    trend: "up",
    icon: "📊",
    color: "#8b5cf6",
    recommendation: "Continue trend",
    impact: "3% efficiency gain"
  }
];

// Detailed report data
const detailedReportData = [
  { date: "2024-01-21", item: "Rice", used: 45, wasted: 3, cost: 2250 },
  { date: "2024-01-21", item: "Dal", used: 25, wasted: 2, cost: 1250 },
  { date: "2024-01-21", item: "Vegetables", used: 35, wasted: 5, cost: 1750 },
  { date: "2024-01-21", item: "Oil", used: 8, wasted: 1, cost: 1200 },
  { date: "2024-01-21", item: "Spices", used: 5, wasted: 0.5, cost: 1750 },
  { date: "2024-01-20", item: "Rice", used: 42, wasted: 2, cost: 2100 },
  { date: "2024-01-20", item: "Dal", used: 22, wasted: 3, cost: 1100 },
  { date: "2024-01-20", item: "Vegetables", used: 38, wasted: 4, cost: 1900 }
];

const Reports = () => {
  const [userData, setUserData] = useState({});
  const [range, setRange] = useState("week");
  const [chartData, setChartData] = useState(weeklyData);
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  useEffect(() => {
    // Get user data from localStorage
    const storedUser = localStorage.getItem('userData');
    if (storedUser) {
      setUserData(JSON.parse(storedUser));
    }
  }, []);

  // Update chart data when range changes
  useEffect(() => {
    if (range === "day") setChartData(dailyData);
    if (range === "week") setChartData(weeklyData);
    if (range === "month") setChartData(monthlyData);
  }, [range]);

  // Calculate KPI values based on current chart data
  const calculateKPIs = () => {
    if (chartData.length === 0) return {
      totalStockUsage: 0,
      totalExpense: 0,
      totalConsumption: 0,
      totalWastage: 0,
      menuEfficiency: 0
    };

    const totalStockUsage = chartData.reduce((sum, item) => sum + item.stockUsage, 0);
    const totalExpense = chartData.reduce((sum, item) => sum + item.expense, 0);
    const totalConsumption = chartData.reduce((sum, item) => sum + item.consumption, 0);
    const totalWastage = chartData.reduce((sum, item) => sum + item.wastage, 0);
    const avgEfficiency = Math.round(chartData.reduce((sum, item) => sum + item.efficiency, 0) / chartData.length);

    return { totalStockUsage, totalExpense, totalConsumption, totalWastage, menuEfficiency: avgEfficiency };
  };

  const kpis = calculateKPIs();
  const consumptionWastageData = getConsumptionWastageData(chartData);

  // Get current date and day
  const getCurrentDateInfo = () => {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = now.toLocaleDateString('en-US', options);
    return formattedDate;
  };

  const handleDownload = () => {
    const exportData = {
      exportedAt: new Date().toISOString(),
      dateRange: range,
      kpis,
      chartData,
      aiInsights,
      detailedReportData
    };

    // Create and download JSON file
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

    const exportFileDefaultName = `reports-analytics-${range}-${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
    // You can implement actual theme switching logic here
  };

  return (
    <div className={`reports-dashboard ${isDarkTheme ? 'dark-theme' : ''}`}>
      {/* 🔄 NEW VIOLET GRADIENT HEADER - MATCHING HOME & INVENTORY STYLE */}
      <div className="reports-header">
        <div className="header-main">
          <div className="header-left">
            <h1 className="page-title">Reports & Analysis</h1>
            <p className="current-date">{getCurrentDateInfo()}</p>
          </div>
          <div className="header-right">
            <button className="header-icon-btn" onClick={toggleTheme} title="Toggle Theme">
              <span className="icon">🌙</span>
            </button>
            <button className="header-icon-btn" onClick={handleDownload} title="Download/Export Data">
              <span className="icon">📥</span>
            </button>
            <div className="user-badge">
              <span className="user-icon">👤</span>
              <span className="user-name">Admin User</span>
            </div>
          </div>
        </div>

        {/* Date Range Selector - Moved below header */}
        <div className="date-filter-section">
          <div className="filter-group">
            <label className="filter-label">Time Period:</label>
            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="date-filter-select"
            >
              <option value="day">📅 Daily</option>
              <option value="week">📊 Weekly</option>
              <option value="month">📈 Monthly</option>
            </select>
          </div>
        </div>
      </div>

      {/* 2️⃣ KPI SUMMARY CARDS */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon">📦</div>
          <div className="kpi-content">
            <div className="kpi-title">Total Stock Usage</div>
            <div className="kpi-value">{kpis.totalStockUsage.toLocaleString()} kg</div>
            <div className="kpi-subtitle">This {range}</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">💰</div>
          <div className="kpi-content">
            <div className="kpi-title">Total Expense</div>
            <div className="kpi-value">₹{kpis.totalExpense.toLocaleString()}</div>
            <div className="kpi-subtitle">Operational cost</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">🍽️</div>
          <div className="kpi-content">
            <div className="kpi-title">Total Consumption</div>
            <div className="kpi-value">{kpis.totalConsumption.toLocaleString()}</div>
            <div className="kpi-subtitle">Meals served</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">⚠️</div>
          <div className="kpi-content">
            <div className="kpi-title">Total Wastage</div>
            <div className="kpi-value">{kpis.totalWastage} kg</div>
            <div className="kpi-subtitle">Food wasted</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">📊</div>
          <div className="kpi-content">
            <div className="kpi-title">Menu Efficiency</div>
            <div className="kpi-value">{kpis.menuEfficiency}%</div>
            <div className="kpi-subtitle">Overall performance</div>
          </div>
        </div>
      </div>

      {/* 3️⃣ GRAPH SECTIONS */}
      <div className="charts-grid">
        {/* A) Stock Usage Trend - Line Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>📈 Stock Usage Trend</h3>
            <span className="chart-period">{range.charAt(0).toUpperCase() + range.slice(1)} view</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="date"
                  stroke="#666"
                  fontSize={12}
                  tickFormatter={(value) => {
                    if (range === 'day') return new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    return value;
                  }}
                />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #ddd',
                    borderRadius: '8px'
                  }}
                  formatter={(value) => [`${value} kg`, 'Stock Usage']}
                />
                <Line
                  type="monotone"
                  dataKey="stockUsage"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* B) Expense Trend - Bar Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>💰 Expense Trend</h3>
            <span className="chart-period">Daily expenses</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="date"
                  stroke="#666"
                  fontSize={12}
                  tickFormatter={(value) => {
                    if (range === 'day') return new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    return value;
                  }}
                />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #ddd',
                    borderRadius: '8px'
                  }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Expense']}
                />
                <Bar
                  dataKey="expense"
                  fill="#10b981"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* C) Consumption vs Wastage - Grouped Bar Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>⚖️ Consumption vs Wastage</h3>
            <span className="chart-period">By meal type</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={consumptionWastageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="meal" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #ddd',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Bar dataKey="consumed" fill="#10b981" name="Consumed" radius={[2, 2, 0, 0]} />
                <Bar dataKey="wasted" fill="#ef4444" name="Wasted" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* D) Menu Efficiency by Meal - Donut Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>🎯 Menu Efficiency by Meal</h3>
            <span className="chart-period">Performance metrics</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={menuEfficiencyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {menuEfficiencyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 4️⃣ AI INSIGHTS SECTION */}
      <div className="insights-section">
        <div className="section-header">
          <h2>🤖 AI-Powered Insights & Recommendations</h2>
          <p>Data-driven recommendations with visual impact analysis</p>
        </div>
        <div className="insights-grid">
          {aiInsights.map((insight, index) => (
            <div key={index} className={`insight-card ${insight.type}`}>
              <div className="insight-header">
                <div className="insight-icon" style={{ backgroundColor: `${insight.color}20`, borderColor: insight.color }}>
                  {insight.icon}
                </div>
                <div className="insight-meta">
                  <h4 className="insight-title">{insight.title}</h4>
                  <div className="insight-trend">
                    <span className={`trend-indicator ${insight.trend}`}>
                      {insight.trend === 'up' ? '↗️' : insight.trend === 'down' ? '↘️' : '➡️'}
                    </span>
                    <span className="metric-value">{insight.metric}{insight.type === 'success' ? '%' : insight.type === 'analysis' ? '%' : '%'}</span>
                  </div>
                </div>
              </div>

              <div className="insight-content">
                <p className="insight-description">{insight.description}</p>

                {/* Visual Progress Bar */}
                <div className="insight-progress">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${Math.min(insight.metric, 100)}%`,
                        backgroundColor: insight.color
                      }}
                    ></div>
                  </div>
                  <span className="progress-label">
                    {insight.type === 'warning' ? 'Wastage Level' :
                     insight.type === 'trend' ? 'Usage Trend' :
                     insight.type === 'suggestion' ? 'Optimization Potential' :
                     insight.type === 'success' ? 'Efficiency Rate' :
                     insight.type === 'target' ? 'Savings Potential' : 'Performance'}
                  </span>
                </div>

                {/* Recommendation & Impact */}
                <div className="insight-actions">
                  <div className="recommendation">
                    <span className="action-label">💡 Action:</span>
                    <span className="action-text">{insight.recommendation}</span>
                  </div>
                  <div className="impact">
                    <span className="impact-label">💰 Impact:</span>
                    <span className="impact-text">{insight.impact}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Dashboard */}
        <div className="insights-summary">
          <div className="summary-card">
            <h3>📈 Key Performance Indicators</h3>
            <div className="summary-metrics">
              <div className="metric-item">
                <div className="metric-circle" style={{ background: `conic-gradient(#10b981 0% ${aiInsights[3].metric}%, #e5e7eb ${aiInsights[3].metric}% 100%)` }}>
                  <span className="metric-value">{aiInsights[3].metric}%</span>
                </div>
                <span className="metric-label">Best Efficiency</span>
              </div>
              <div className="metric-item">
                <div className="metric-circle" style={{ background: `conic-gradient(#ef4444 0% ${aiInsights[0].metric}%, #e5e7eb ${aiInsights[0].metric}% 100%)` }}>
                  <span className="metric-value">{aiInsights[0].metric}%</span>
                </div>
                <span className="metric-label">Wastage Alert</span>
              </div>
              <div className="metric-item">
                <div className="metric-circle" style={{ background: `conic-gradient(#3b82f6 0% ${aiInsights[4].metric}%, #e5e7eb ${aiInsights[4].metric}% 100%)` }}>
                  <span className="metric-value">{aiInsights[4].metric}%</span>
                </div>
                <span className="metric-label">Savings Potential</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5️⃣ DETAILED REPORT TABLES */}
      <div className="reports-section">
        <div className="section-header">
          <h2>📄 Detailed Stock Usage Report</h2>
          <p>Comprehensive breakdown of {range} consumption and costs</p>
        </div>
        <div className="table-card">
          <div className="table-container">
            <table className="detailed-report-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Item Name</th>
                  <th>Used Quantity</th>
                  <th>Wasted Quantity</th>
                  <th>Cost Impact</th>
                </tr>
              </thead>
              <tbody>
                {detailedReportData.map((row, index) => (
                  <tr key={index}>
                    <td>{new Date(row.date).toLocaleDateString()}</td>
                    <td className="item-name">{row.item}</td>
                    <td className="quantity-cell">{row.used} kg</td>
                    <td className="wastage-cell">{row.wasted} kg</td>
                    <td className="cost-cell">₹{row.cost.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
