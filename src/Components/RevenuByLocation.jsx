import React from "react";
const locations = [
  { name: "New York", revenue: 72, total: 100 },
  { name: "San Francisco", revenue: 39, total: 100 },
  { name: "Sydney", revenue: 25, total: 100 },
  { name: "Singapore", revenue: 61, total: 100 },
];
const RevenuByLocation = () => {
  return (
    <div className=" w-[29%] bg-primaryLight rounded-2xl space-y-6 p-6">
      <h3 className="text-md font-semibold pr-6 text-black">
        Revenue By Location
      </h3>
      <img src="/images/world_map.webp" className="" alt="world map" />

      {/* Location List with Progress Bars */}
      <div className="space-y-4">
        {locations.map((location, index) => (
          <div key={index} className="flex text-xs items-center">
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <p className="text-gray-700 font-semibold mb-1">
                  {location.name}
                </p>
                <p className="text-gray-700 font-semibold ml-4">
                  {location.revenue}K
                </p>
              </div>
              <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-secondaryCyan rounded-full"
                  style={{
                    width: `${(location.revenue / location.total) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RevenuByLocation;
