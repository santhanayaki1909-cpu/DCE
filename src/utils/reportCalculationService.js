/**
 * Report Calculation Service
 * Computes all metrics and data for Reports & Analytics page
 */

import dataService from './dataService';

class ReportCalculationService {
  constructor() {
    this.dataService = dataService;
  }

  // Calculate summary cards data
  calculateSummaryCards(reportType) {
    const consumptionMetrics = this.dataService.calculateConsumptionMetrics(reportType);
    const wastageMetrics = this.dataService.calculateWastageMetrics(reportType);
    const expenseMetrics = this.dataService.calculateExpenseMetrics(reportType);

    const consumptionPercentage = consumptionMetrics.totalCooked > 0 ?
      (consumptionMetrics.totalConsumption / consumptionMetrics.totalCooked) * 100 : 0;

    const wastagePercentage = consumptionMetrics.totalConsumption > 0 ?
      (wastageMetrics.totalWastage / consumptionMetrics.totalConsumption) * 100 : 0;

    return {
      moneySpent: expenseMetrics.totalExpenses,
      totalConsumption: consumptionMetrics.totalConsumption,
      totalWastage: wastageMetrics.totalWastage,
      consumptionPercentage: consumptionPercentage,
      menuEfficiency: consumptionMetrics.efficiency,
      wastagePercentage: wastagePercentage
    };
  }

  // Calculate stock usage data
  calculateStockUsage(reportType) {
    const stockUsage = this.dataService.calculateStockUsage(reportType);

    return stockUsage.map(item => ({
      item: item.name,
      used: Math.round(item.used * 100) / 100,
      remaining: Math.round(item.remaining * 100) / 100,
      unit: item.unit
    }));
  }

  // Calculate expense distribution data
  calculateExpenseDistribution(reportType) {
    const expenseMetrics = this.dataService.calculateExpenseMetrics(reportType);
    const totalExpenses = expenseMetrics.totalExpenses;

    const expenseData = Object.entries(expenseMetrics.expensesByCategory).map(([category, amount]) => ({
      category,
      amount,
      percentage: totalExpenses > 0 ? Math.round((amount / totalExpenses) * 100) : 0
    }));

    return expenseData.sort((a, b) => b.amount - a.amount);
  }

  // Calculate menu efficiency by meal
  calculateMenuEfficiencyByMeal(reportType) {
    const mealEfficiency = this.dataService.calculateMealEfficiency(reportType);

    return Object.entries(mealEfficiency).map(([meal, efficiency]) => ({
      meal,
      efficiency: Math.round(efficiency * 10) / 10
    }));
  }

  // Get trend data for charts
  getTrendData(reportType) {
    return this.dataService.getTrendData(reportType);
  }

  // Generate AI insights
  generateInsights(reportType) {
    return this.dataService.generateInsights(reportType);
  }

  // Get detailed stock usage table data
  getDetailedStockUsage(reportType) {
    const stockUsage = this.calculateStockUsage(reportType);

    return stockUsage.map(item => {
      const remaining = item.remaining;
      let status, actionRequired;

      if (remaining < 0) {
        status = 'Critical';
        actionRequired = '🔴 Immediate Restock Required';
      } else if (remaining < 50) {
        status = 'Low';
        actionRequired = '🟡 Restock Soon';
      } else if (remaining < 100) {
        status = 'Warning';
        actionRequired = '🟠 Monitor Closely';
      } else {
        status = 'Good';
        actionRequired = '✅ OK';
      }

      return {
        item: item.item,
        used: item.used,
        remaining: remaining,
        unit: item.unit,
        status,
        actionRequired
      };
    });
  }

  // Export data for different formats
  exportData(reportType, _format) {
    const summaryCards = this.calculateSummaryCards(reportType);
    const stockUsage = this.calculateStockUsage(reportType);
    const expenseDistribution = this.calculateExpenseDistribution(reportType);
    const menuEfficiency = this.calculateMenuEfficiencyByMeal(reportType);
    const trendData = this.getTrendData(reportType);
    const insights = this.generateInsights(reportType);

    const exportData = {
      exportedAt: new Date().toISOString(),
      reportType,
      summaryCards,
      stockUsage,
      expenseDistribution,
      menuEfficiency,
      trendData,
      insights,
      detailedStockUsage: this.getDetailedStockUsage(reportType)
    };

    return exportData;
  }
}

// Export singleton instance
export default new ReportCalculationService();