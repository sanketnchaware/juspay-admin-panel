import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Direct", value: 300.56, color: "#1c1c1c" },
  { name: "Affiliate", value: 135.18, color: "#a1e3cc" },
  { name: "Sponsored", value: 154.02, color: "#9fa8fc" },
  { name: "E-mail", value: 48.96, color: "#9cd6f3" },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name, value } = payload[0];
    return (
      <div className="bg-white px-3 py-2 border border-gray-300 rounded-lg shadow-md">
        <p className="text-sm font-semibold text-gray-800">{`${name}: $${value}`}</p>
      </div>
    );
  }
  return null;
};

export default function TotalSales() {
  return (
    <div className="relative w-[29%] bg-primaryLight rounded-2xl p-6 flex flex-col  ">
      {/* Header */}
      <h3 className="text-lg font-semibold text-black">Total Sales</h3>

      {/* Tight Donut */}
      <div className="w-32 h-32 m-auto">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={35}
              outerRadius={50}
              paddingAngle={8}
              cornerRadius={40}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Custom Legend */}
      <div className="w-full space-y-2">
        {data.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between text-sm font-medium text-gray-700"
          >
            <div className="flex items-center space-x-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              ></span>
              <span>{item.name}</span>
            </div>
            <span className="text-gray-900">${item.value.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
