import { ArrowBigDownDashIcon, ArrowBigUpDashIcon } from "lucide-react";
import React from "react";

const StatisticCards = ({ background, title, total, value, isProfit }) => {
  console.log("background:", background);
  return (
    <div className={`${background} p-6 space-y-4 rounded-2xl  `}>
      <p className="text-md font-bold">{title}</p>
      <div className="flex items-center w-full justify-between ">
        <p className="text-2xl font-extrabold">{total}</p>

        <div className="flex items-center  ">
          <p className="text-xs">{value}</p>
          {isProfit ? <ArrowBigUpDashIcon /> : <ArrowBigDownDashIcon />}
        </div>
      </div>
    </div>
  );
};

export default StatisticCards;
