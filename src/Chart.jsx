import React from 'react';

import { PieChart, Pie, Cell } from "recharts";

export default function Chart({ budget, totalExpense, remaining }) {

  const pieData = [
    { name: "Travel", value: 2500 },
    { name: "Groceries", value: 3000 },
    { name: "Food & Drink", value: 4205 },
    { name: "Health", value: 2500 },
  ];

  const COLORS = ["#4F46E5", "#F97316", "#F87171", "#10B981"];


  return (
    <div className="charts-container">
      {/* Pie Chart */}
      <div className="chart-card">

        <div style={{ width: "300px", height: "300px" }}>
          <PieChart width={300} height={300}>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={3}
              fill="#8884d8"
              dataKey="value">

              {pieData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>

          </PieChart>
        </div>
      </div>

    </div>
  )
}

