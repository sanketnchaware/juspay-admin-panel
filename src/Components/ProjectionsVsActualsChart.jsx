import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts";

// The data for your chart
const data = [
  { name: "Jan", actuals: 16, projections: 4 },
  { name: "Feb", actuals: 19.5, projections: 5 },
  { name: "Mar", actuals: 17, projections: 4 },
  { name: "Apr", actuals: 21.5, projections: 5.5 },
  { name: "May", actuals: 14, projections: 3.5 },
  { name: "Jun", actuals: 19.5, projections: 5.5 },
];

const formatYAxisTick = (value) => {
  if (value === 0) return "0";
  return `${value}M`;
};

const ProjectionsVsActualsChart = () => {
  return (
    <div className=" bg-primaryLight pr-8 pb-14 pt-6 space-y-4 rounded-2xl">
      <p className="text-md font-bold px-6">Projection vs Values</p>
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis
            dataKey="name"
            dy={10}
            tickLine={false}
            tick={{ fill: "#1C1C1C66", fontSize: 12, opacity: 10 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            ticks={[0, 10, 20, 30]}
            tick={{ fill: "#1C1C1C66", fontSize: 12, opacity: 10 }}
            tickFormatter={formatYAxisTick}
          />
          <Tooltip /> <CartesianGrid vertical={false} stroke="#ccc" />
          <Legend content={<></>} />
          <Bar barSize={20} dataKey="actuals" stackId="a" fill="#A8C5DA" />
          <Bar
            barSize={20}
            dataKey="projections"
            stackId="a"
            fill="#b9d6eb"
            radius={[5, 5, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>{" "}
    </div>
  );
};

export default ProjectionsVsActualsChart;
