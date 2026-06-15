import React from 'react';

interface AnalyticsChartsProps {
  data: any[]; // We'll define a more specific type if needed
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ data }) => {
  // For now, we'll just display a placeholder or a simple table
  // In a real app, we would use a charting library like Chart.js or Recharts
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-4">Analytics Charts</h2>
      {data.length === 0 ? (
        <p className="text-center text-gray-500">No data available</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Schedule ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Metric Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Value
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {data.map((item) => (
                <tr key={`${item.scheduleId}-${item.metricName}`} className="bg-white">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.scheduleId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.metricName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                    {item.totalValue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};