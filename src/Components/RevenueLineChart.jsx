import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// --- Data for the new Line Chart ---
// Note: 'currentWeekSolid' for historical data, 'currentWeekDotted' for future/projected.
const revenueData = [
  {
    name: "Jan",
    previousWeek: 7,
    currentWeekSolid: 12,
    currentWeekDotted: null,
  },
  {
    name: "Feb",
    previousWeek: 17,
    currentWeekSolid: 8,
    currentWeekDotted: null,
  },
  {
    name: "Mar",
    previousWeek: 10,
    currentWeekSolid: 9,
    currentWeekDotted: null,
  },
  { name: "Apr", previousWeek: 9, currentWeekSolid: 16, currentWeekDotted: 16 }, // 'currentWeekSolid' ends here
  {
    name: "May",
    previousWeek: 12,
    currentWeekSolid: null,
    currentWeekDotted: 19,
  },
  {
    name: "Jun",
    previousWeek: 22,
    currentWeekSolid: null,
    currentWeekDotted: 21,
  },
];

// --- Custom Tooltip Component ---
const CustomLineTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip bg-white p-2 border border-gray-300 rounded shadow-md">
        <p className="font-bold text-gray-700">{`${label}`}</p>
        {payload.map((pld, index) => (
          <div
            key={index}
            className="flex items-center"
            style={{ color: pld.stroke }}
          >
            {`${pld.dataKey
              .replace("currentWeekSolid", "Current Week")
              .replace("currentWeekDotted", "Current Week")
              .replace("previousWeek", "Previous Week")}: ${pld.value}M`}
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// --- Custom Legend Component with Tailwind CSS ---
const CustomLineLegend = (props) => {
  const currentWeekTotal = "$58,211";
  const previousWeekTotal = "$68,768";

  const data = [
    {
      title: "Current Week",
      value: "$58,211",
      color: "bg-primaryBrand",
    },
    {
      title: "Previous Week",
      value: "$68,768",
      color: "bg-secondaryCyan",
    },
  ];

  return (
    <div className="  flex pt-6 pb-2 pl-10 divide-lightBlack  divide-x-2 justify-start items-center ">
      <h3 className="text-md font-semibold pr-6   text-black">Revenue</h3>
      <div className="flex items-center pl-6 gap-8">
        {data.map((item) => {
          return (
            <div className="flex  gap-2 items-center">
              <div className="flex items-center">
                <span
                  className={`inline-block w-2.5 h-2.5 rounded-full ${item.color} mr-2`}
                ></span>
                <p className="text-md ">{item.title}</p>
              </div>
              <p className="font-semibold text-md">{item.value}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// --- Y-axis Tick Formatter ---
const formatRevenueYAxisTick = (value) => {
  if (value === 0) return "0";
  return `${value}M`;
};

const RevenueLineChart = () => {
  return (
    <div className="bg-primaryLight w-[80%]  pr-8 pb-6  space-y-4 rounded-2xl">
      <CustomLineLegend />
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={revenueData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid
            vertical={false}
            strokeDasharray="3 3"
            stroke="#e0e0e0"
          />
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#4a4a4a", fontSize: 12, dy: 10 }}
          />
          <YAxis
            domain={[0, 30]}
            ticks={[0, 10, 20, 30]}
            tickFormatter={formatRevenueYAxisTick}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomLineTooltip />} />
          {/* Previous Week Line */}
          <Line
            type="monotone"
            dataKey="previousWeek"
            stroke="#a0aec0"
            strokeWidth={2}
            dot={false}
          />
          {/* Current Week Solid Line (for historical data) */}
          <Line
            type="monotone"
            dataKey="currentWeekSolid"
            stroke="#000"
            strokeWidth={2}
            dot={false}
          />
          {/* Current Week Dotted Line (for projected/future data) */}
          <Line
            type="monotone"
            dataKey="currentWeekDotted"
            stroke="#000"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueLineChart;
