import React, { memo, useRef, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import Card from '../Common/Card';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const ResultChart = memo(({ correct, wrong, skipped, totalQuestions }) => {
  const pieData = {
    labels: ['Correct', 'Wrong', 'Skipped'],
    datasets: [
      {
        data: [correct, wrong, skipped],
        backgroundColor: ['#10B981', '#EF4444', '#F59E0B'],
        borderColor: ['#10B981', '#EF4444', '#F59E0B'],
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: ['Correct', 'Wrong', 'Skipped'],
    datasets: [
      {
        label: 'Questions',
        data: [correct, wrong, skipped],
        backgroundColor: ['rgba(16, 185, 129, 0.6)', 'rgba(239, 68, 68, 0.6)', 'rgba(245, 158, 11, 0.6)'],
        borderColor: ['#10B981', '#EF4444', '#F59E0B'],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: 'rgba(255,255,255,0.7)',
        },
      },
    },
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card variant="glass-dark">
        <h4 className="text-sm font-medium text-white/60 mb-4 text-center">Distribution</h4>
        <div className="max-w-[250px] mx-auto">
          <Pie data={pieData} options={options} />
        </div>
      </Card>
      <Card variant="glass-dark">
        <h4 className="text-sm font-medium text-white/60 mb-4 text-center">Performance</h4>
        <Bar data={barData} options={options} />
      </Card>
    </div>
  );
});

ResultChart.displayName = 'ResultChart';

export default ResultChart;