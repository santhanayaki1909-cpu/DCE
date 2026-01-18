// Utility function to download data as PDF
export const downloadAsPDF = async (data, filename) => {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF();

  // Set up document
  doc.setFontSize(20);
  doc.text('Smart Mess Dashboard Report', 20, 30);

  doc.setFontSize(12);
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 45);

  let yPosition = 65;

  // Menu Planning Section
  if (data.todayMenu) {
    doc.setFontSize(16);
    doc.text('Menu Planning', 20, yPosition);
    yPosition += 15;

    doc.setFontSize(12);
    ['breakfast', 'lunch', 'dinner'].forEach(meal => {
      if (data.todayMenu[meal]) {
        doc.text(`${meal.charAt(0).toUpperCase() + meal.slice(1)}:`, 25, yPosition);
        yPosition += 10;

        data.todayMenu[meal].items.forEach(item => {
          doc.text(`• ${item}`, 35, yPosition);
          yPosition += 8;
        });

        doc.text(`Quantity: ${data.todayMenu[meal].quantity} people`, 35, yPosition);
        yPosition += 15;
      }
    });
  }

  // Consumption Data
  if (data.todayConsumption) {
    doc.setFontSize(16);
    doc.text('Consumption & Waste Report', 20, yPosition);
    yPosition += 15;

    doc.setFontSize(12);
    ['breakfast', 'lunch', 'dinner'].forEach(meal => {
      if (data.todayConsumption[meal]) {
        doc.text(`${meal.charAt(0).toUpperCase() + meal.slice(1)}:`, 25, yPosition);
        yPosition += 10;

        doc.text(`Cooked: ${data.todayConsumption[meal].cooked}`, 35, yPosition);
        yPosition += 8;
        doc.text(`Consumed: ${data.todayConsumption[meal].consumed}`, 35, yPosition);
        yPosition += 8;
        doc.text(`Wasted: ${data.todayConsumption[meal].wasted}`, 35, yPosition);
        yPosition += 15;
      }
    });
  }

  // Stock Summary
  if (data.stockSummary) {
    doc.setFontSize(16);
    doc.text('Stock Summary', 20, yPosition);
    yPosition += 15;

    doc.setFontSize(12);
    doc.text(`Current Stock: ${data.stockSummary.currentStock} items`, 25, yPosition);
    yPosition += 10;
    doc.text(`Low Stock Items: ${data.stockSummary.lowStock}`, 25, yPosition);
    yPosition += 10;
    doc.text(`Total Items: ${data.stockSummary.totalItems}`, 25, yPosition);
    yPosition += 10;
    doc.text(`Near Expiry: ${data.stockSummary.nearExpiry}`, 25, yPosition);
  }

  // Save the PDF
  doc.save(filename || `smart-mess-report-${new Date().toISOString().split('T')[0]}.pdf`);
};

// Legacy JSON download (keeping for compatibility)
export const downloadAsJSON = (data, filename) => {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename || `data-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Export data as CSV (compatible with Excel)
export const downloadAsCSV = (data, filename) => {
  let csvContent = '';

  // Helper function to flatten object
  const flattenObject = (obj, prefix = '') => {
    let result = {};
    for (let key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        let newKey = prefix ? `${prefix}.${key}` : key;
        if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
          Object.assign(result, flattenObject(obj[key], newKey));
        } else if (Array.isArray(obj[key])) {
          // Handle arrays by converting to string
          result[newKey] = JSON.stringify(obj[key]);
        } else {
          result[newKey] = obj[key];
        }
      }
    }
    return result;
  };

  // Flatten the data
  const flatData = flattenObject(data);

  // Create CSV headers
  const headers = Object.keys(flatData);
  csvContent += headers.join(',') + '\n';

  // Create CSV values
  const values = headers.map(header => {
    const value = flatData[header];
    // Escape commas and quotes in values
    if (typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))) {
      return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
  });
  csvContent += values.join(',') + '\n';

  // Create and download blob
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename || `data-${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Format date as "Sunday, January 11, 2026"
export const formatDateLong = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Get current date formatted
export const getCurrentDate = () => {
  return new Date().toISOString().split('T')[0];
};

// Format date for display
export const formatDateDisplay = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};
