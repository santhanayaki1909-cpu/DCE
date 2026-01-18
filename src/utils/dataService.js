/**
 * Centralized data service for Reports & Analytics
 * Provides mock data that simulates real backend data
 * Can be easily replaced with actual API calls later
 */

class DataService {
  constructor() {
    this.inventory = this.initializeInventory();
    this.consumptionLogs = this.initializeConsumptionLogs();
    this.wastageLogs = this.initializeWastageLogs();
    this.expenseLogs = this.initializeExpenseLogs();
    this.menuPlans = this.initializeMenuPlans();
  }

  // Initialize inventory data
  initializeInventory() {
    return [
      { id: 1, name: 'Rice', quantity: 1500, unit: 'kg', pricePerUnit: 45, category: 'Grains' },
      { id: 2, name: 'Wheat Flour', quantity: 800, unit: 'kg', pricePerUnit: 38, category: 'Grains' },
      { id: 3, name: 'Dal', quantity: 80, unit: 'kg', pricePerUnit: 120, category: 'Pulses' },
      { id: 4, name: 'Vegetables', quantity: 200, unit: 'kg', pricePerUnit: 60, category: 'Vegetables' },
      { id: 5, name: 'Cooking Oil', quantity: 150, unit: 'L', pricePerUnit: 180, category: 'Oils' },
      { id: 6, name: 'Spices Mix', quantity: 50, unit: 'kg', pricePerUnit: 350, category: 'Spices' },
      { id: 7, name: 'Sugar', quantity: 120, unit: 'kg', pricePerUnit: 55, category: 'Others' },
      { id: 8, name: 'Salt', quantity: 75, unit: 'kg', pricePerUnit: 25, category: 'Others' },
      { id: 9, name: 'Turmeric Powder', quantity: 30, unit: 'kg', pricePerUnit: 280, category: 'Spices' },
      { id: 10, name: 'Red Chilli Powder', quantity: 25, unit: 'kg', pricePerUnit: 320, category: 'Spices' }
    ];
  }

  // Initialize consumption logs (simulated data for last 30 days)
  initializeConsumptionLogs() {
    const logs = [];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      // Simulate consumption data
      logs.push({
        date: date.toISOString().split('T')[0],
        meals: {
          breakfast: {
            cooked: Math.floor(Math.random() * 50) + 150, // 150-200 servings
            consumed: Math.floor(Math.random() * 40) + 140, // slightly less than cooked
            items: ['Rice', 'Dal', 'Vegetables', 'Oil']
          },
          lunch: {
            cooked: Math.floor(Math.random() * 100) + 300, // 300-400 servings
            consumed: Math.floor(Math.random() * 80) + 280, // slightly less than cooked
            items: ['Rice', 'Dal', 'Vegetables', 'Oil', 'Spices']
          },
          dinner: {
            cooked: Math.floor(Math.random() * 80) + 250, // 250-330 servings
            consumed: Math.floor(Math.random() * 70) + 230, // slightly less than cooked
            items: ['Rice', 'Dal', 'Vegetables', 'Oil', 'Spices']
          }
        }
      });
    }

    return logs;
  }

  // Initialize wastage logs
  initializeWastageLogs() {
    const logs = [];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      logs.push({
        date: date.toISOString().split('T')[0],
        wastage: {
          Rice: Math.floor(Math.random() * 10) + 5, // 5-15 kg
          Dal: Math.floor(Math.random() * 5) + 2, // 2-7 kg
          Vegetables: Math.floor(Math.random() * 8) + 3, // 3-11 kg
          Oil: Math.floor(Math.random() * 2) + 1, // 1-3 L
          total: 0 // will be calculated
        }
      });

      // Calculate total wastage
      logs[i].wastage.total = Object.values(logs[i].wastage).reduce((sum, val) => typeof val === 'number' ? sum + val : sum, 0);
    }

    return logs;
  }

  // Initialize expense logs
  initializeExpenseLogs() {
    const logs = [];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      logs.push({
        date: date.toISOString().split('T')[0],
        expenses: [
          { item: 'Rice', amount: Math.floor(Math.random() * 2000) + 1000, quantity: Math.floor(Math.random() * 50) + 25 },
          { item: 'Vegetables', amount: Math.floor(Math.random() * 1500) + 800, quantity: Math.floor(Math.random() * 30) + 15 },
          { item: 'Dal', amount: Math.floor(Math.random() * 1000) + 500, quantity: Math.floor(Math.random() * 10) + 5 },
          { item: 'Oil', amount: Math.floor(Math.random() * 500) + 200, quantity: Math.floor(Math.random() * 5) + 2 },
          { item: 'Spices', amount: Math.floor(Math.random() * 300) + 100, quantity: Math.floor(Math.random() * 3) + 1 }
        ]
      });
    }

    return logs;
  }

  // Initialize menu plans
  initializeMenuPlans() {
    return {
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
  }

  // Get data for a specific date range
  getDataForPeriod(period) {
    const today = new Date();
    let startDate, endDate;

    switch (period) {
      case 'daily':
        startDate = new Date(today);
        endDate = new Date(today);
        break;
      case 'weekly':
        startDate = new Date(today);
        startDate.setDate(today.getDate() - 6);
        endDate = new Date(today);
        break;
      case 'monthly':
        startDate = new Date(today);
        startDate.setDate(today.getDate() - 29);
        endDate = new Date(today);
        break;
      default:
        startDate = new Date(today);
        startDate.setDate(today.getDate() - 29);
        endDate = new Date(today);
    }

    const startDateStr = startDate.toISOString().split('T')[0];
    const endDateStr = endDate.toISOString().split('T')[0];

    return {
      consumptionLogs: this.consumptionLogs.filter(log =>
        log.date >= startDateStr && log.date <= endDateStr
      ),
      wastageLogs: this.wastageLogs.filter(log =>
        log.date >= startDateStr && log.date <= endDateStr
      ),
      expenseLogs: this.expenseLogs.filter(log =>
        log.date >= startDateStr && log.date <= endDateStr
      )
    };
  }

  // Calculate stock usage for a period
  calculateStockUsage(period) {
    const data = this.getDataForPeriod(period);
    const usage = {};

    // Initialize usage for all inventory items
    this.inventory.forEach(item => {
      usage[item.name] = {
        opening: item.quantity,
        used: 0,
        remaining: item.quantity,
        unit: item.unit
      };
    });

    // Calculate usage from consumption logs
    data.consumptionLogs.forEach(log => {
      Object.values(log.meals).forEach(meal => {
        meal.items.forEach(itemName => {
          if (usage[itemName]) {
            // Estimate usage based on meal size and item type
            const baseUsage = meal.cooked / 100; // rough estimate
            const multiplier = itemName === 'Rice' ? 0.3 :
                             itemName === 'Dal' ? 0.1 :
                             itemName === 'Vegetables' ? 0.15 :
                             itemName === 'Oil' ? 0.02 : 0.05;
            usage[itemName].used += baseUsage * multiplier;
          }
        });
      });
    });

    // Update remaining stock
    Object.keys(usage).forEach(itemName => {
      usage[itemName].remaining = usage[itemName].opening - usage[itemName].used;
    });

    return Object.values(usage);
  }

  // Calculate consumption metrics
  calculateConsumptionMetrics(period) {
    const data = this.getDataForPeriod(period);

    let totalCooked = 0;
    let totalConsumed = 0;

    data.consumptionLogs.forEach(log => {
      Object.values(log.meals).forEach(meal => {
        totalCooked += meal.cooked;
        totalConsumed += meal.consumed;
      });
    });

    return {
      totalConsumption: totalConsumed,
      totalCooked: totalCooked,
      efficiency: totalCooked > 0 ? (totalConsumed / totalCooked) * 100 : 0
    };
  }

  // Calculate wastage metrics
  calculateWastageMetrics(period) {
    const data = this.getDataForPeriod(period);

    let totalWastage = 0;
    const wastageByItem = {};

    data.wastageLogs.forEach(log => {
      totalWastage += log.wastage.total;
      Object.entries(log.wastage).forEach(([item, amount]) => {
        if (item !== 'total' && typeof amount === 'number') {
          wastageByItem[item] = (wastageByItem[item] || 0) + amount;
        }
      });
    });

    return {
      totalWastage,
      wastageByItem
    };
  }

  // Calculate expense metrics
  calculateExpenseMetrics(period) {
    const data = this.getDataForPeriod(period);

    let totalExpenses = 0;
    const expensesByCategory = {};

    data.expenseLogs.forEach(log => {
      log.expenses.forEach(expense => {
        totalExpenses += expense.amount;
        const category = this.getItemCategory(expense.item);
        expensesByCategory[category] = (expensesByCategory[category] || 0) + expense.amount;
      });
    });

    return {
      totalExpenses,
      expensesByCategory
    };
  }

  // Get item category
  getItemCategory(itemName) {
    const item = this.inventory.find(item => item.name === itemName);
    return item ? item.category : 'Others';
  }

  // Generate AI insights
  generateInsights(period) {
    const insights = [];

    // Wastage insights
    const wastageMetrics = this.calculateWastageMetrics(period);
    const topWastageItem = Object.entries(wastageMetrics.wastageByItem)
      .sort(([,a], [,b]) => b - a)[0];

    if (topWastageItem) {
      insights.push(`⚠️ ${topWastageItem[0]} wastage is increasing - consider reducing tomorrow's quantity`);
    }

    // Consumption stability
    const consumptionMetrics = this.calculateConsumptionMetrics(period);
    if (consumptionMetrics.efficiency > 90) {
      insights.push(`✅ Consumption is stable with ${consumptionMetrics.efficiency.toFixed(1)}% efficiency`);
    }

    // Stock alerts
    const stockUsage = this.calculateStockUsage(period);
    const lowStockItems = stockUsage.filter(item => item.remaining < 100);

    if (lowStockItems.length > 0) {
      insights.push(`📦 ${lowStockItems.length} items are running low on stock`);
    }

    // Menu efficiency by meal
    const mealEfficiency = this.calculateMealEfficiency(period);
    const lowEfficiencyMeal = Object.entries(mealEfficiency)
      .sort(([,a], [,b]) => a - b)[0];

    if (lowEfficiencyMeal && lowEfficiencyMeal[1] < 85) {
      insights.push(`📊 ${lowEfficiencyMeal[0]} efficiency is low at ${lowEfficiencyMeal[1].toFixed(1)}%`);
    }

    // Expense insights
    const expenseMetrics = this.calculateExpenseMetrics(period);
    const topExpenseCategory = Object.entries(expenseMetrics.expensesByCategory)
      .sort(([,a], [,b]) => b - a)[0];

    if (topExpenseCategory) {
      insights.push(`💰 ${topExpenseCategory[0]} is the highest expense category`);
    }

    return insights;
  }

  // Calculate meal efficiency
  calculateMealEfficiency(period) {
    const data = this.getDataForPeriod(period);
    const mealEfficiency = { Breakfast: 0, Lunch: 0, Dinner: 0 };
    const mealCounts = { Breakfast: 0, Lunch: 0, Dinner: 0 };

    data.consumptionLogs.forEach(log => {
      Object.entries(log.meals).forEach(([mealType, meal]) => {
        const efficiency = meal.cooked > 0 ? (meal.consumed / meal.cooked) * 100 : 0;
        mealEfficiency[mealType] += efficiency;
        mealCounts[mealType]++;
      });
    });

    // Calculate averages
    Object.keys(mealEfficiency).forEach(meal => {
      if (mealCounts[meal] > 0) {
        mealEfficiency[meal] = mealEfficiency[meal] / mealCounts[meal];
      }
    });

    return mealEfficiency;
  }

  // Get trend data for charts
  getTrendData(period) {
    const data = this.getDataForPeriod(period);
    const days = period === 'daily' ? 1 : period === 'weekly' ? 7 : 30;

    const consumptionTrend = [];
    const wastageTrend = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      const dayConsumption = data.consumptionLogs.find(log => log.date === dateStr);
      const dayWastage = data.wastageLogs.find(log => log.date === dateStr);

      const totalConsumption = dayConsumption ?
        Object.values(dayConsumption.meals).reduce((sum, meal) => sum + meal.consumed, 0) : 0;

      const totalWastage = dayWastage ? dayWastage.wastage.total : 0;

      consumptionTrend.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        consumption: totalConsumption
      });

      wastageTrend.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        wastage: totalWastage
      });
    }

    return { consumptionTrend, wastageTrend };
  }
}

// Export singleton instance
export default new DataService();