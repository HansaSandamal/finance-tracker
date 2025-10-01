import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LineElement, LinearScale, PointElement, Title, Tooltip, Legend, Filler);

const LineChart = ({ transactions }: { transactions: { type: string; amount: number; date: string }[] }) => {
  // Group transactions by date and calculate totals for income and expense
  const groupedData = transactions.reduce(
    (acc, transaction) => {
      const date = new Date(transaction.date).toLocaleDateString("en-GB"); // Format date as DD/MM/YYYY
      if (!acc[date]) acc[date] = { income: 0, expense: 0 };
      if (transaction.type === "income") acc[date].income += transaction.amount;
      if (transaction.type === "expense") acc[date].expense += transaction.amount;
      return acc;
    },
    {} as Record<string, { income: number; expense: number }>
  );

  // Extract labels (dates) and datasets (income and expense)
  const labels = Object.keys(groupedData);
  const incomeData = labels.map((date) => groupedData[date].income);
  const expenseData = labels.map((date) => groupedData[date].expense);

  const data = {
    labels: labels, // Dates on the x-axis
    datasets: [
      {
        label: "Income",
        data: incomeData,
        fill: false,
        borderColor: "rgb(75, 192, 192)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        tension: 0.1,
      },
      {
        label: "Expense",
        data: expenseData,
        fill: false,
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: "rgba(255, 99, 132, 0.2)",
        tension: 0.1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Income vs Expense Over Time",
      },
    },
    scales: {
      y: {
        title: {
          display: true,
          text: "Amount (LKR)",
        },
        display: true,
        min: 0,
      },
      x: {
        title: {
          display: true,
          text: "Date",
        },
        display: true,
      },
    },
  };

  return (
    <div style={{ width: "100%", maxWidth: "800px", margin: "0 auto" }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default LineChart;