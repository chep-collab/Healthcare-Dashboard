import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface ChartProps {
  labels: string[];
  data: number[];
}

const Chart: React.FC<ChartProps> = ({ labels, data }) => {
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Appointments',
        data,
        backgroundColor: 'rgba(34,197,94,0.7)',
      },
    ],
  };

  return <Bar data={chartData} />;
};

export default Chart;
