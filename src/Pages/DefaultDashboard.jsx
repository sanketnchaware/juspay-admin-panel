import React from "react";
import StatisticCards from "../Components/StatisticCards";
import ProjectionsVsActualsChart from "../Components/ProjectionsVsActualsChart";
import RevenueLineChart from "../Components/RevenueLineChart";
import RevenuByLocation from "../Components/RevenuByLocation";
import TopSellingProducts from "../Components/TopSellingProducts";
import TotalSells from "../Components/TotalSells";

const stats = [
  {
    background: "bg-primaryBlue",
    title: "Customers",
    total: 3781,
    value: "+11.01",
    isProfit: true,
  },
  {
    background: "bg-primaryLight",
    title: "Orders",
    total: 12.19,
    value: "-0.03",
    isProfit: false,
  },
  {
    background: "bg-primaryLight",
    title: "Revenue",
    total: 695,
    value: "+15.03",
    isProfit: true,
  },
  {
    background: "bg-primaryPurple",
    title: "Growth",
    total: 30.1,
    value: "+6.08",
    isProfit: true,
  },
];

const DefaultDashboard = () => {
  return (
    <div className="space-y-4 ">
      <p className="text-md font-bold ">e Commerce</p>
      <div className="grid grid-cols-2 gap-4 ">
        <div className=" grid gap-6 grid-cols-2 items-center justify-between">
          {stats.map(({ background, title, total, value, isProfit }) => {
            return (
              <StatisticCards
                background={background}
                title={title}
                total={total}
                value={value}
                isProfit={isProfit}
              />
            );
          })}
        </div>
        <ProjectionsVsActualsChart />
      </div>

      <div className="flex gap-4 justify-between">
        <RevenueLineChart />
        <RevenuByLocation />
      </div>

      <div className="flex gap-4 justify-between">
        <TopSellingProducts />
        <TotalSells />
      </div>
    </div>
  );
};

export default DefaultDashboard;
