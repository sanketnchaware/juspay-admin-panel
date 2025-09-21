import React from "react";

const products = [
  {
    name: "ASOS Ridley High Waist",
    price: 79.49,
    quantity: 82,
    amount: 6518.18,
  },
  {
    name: "Marco Lightweight Shirt",
    price: 128.5,
    quantity: 37,
    amount: 4754.5,
  },
  { name: "Half Sleeve Shirt", price: 39.99, quantity: 64, amount: 2559.36 },
  { name: "Lightweight Jacket", price: 20.0, quantity: 184, amount: 3680.0 },
  { name: "Marco Shoes", price: 79.49, quantity: 64, amount: 1965.81 },
];

const TopSellingProducts = () => {
  return (
    <div className="bg-primaryLight p-6 rounded-2xl shadow-lg  space-y-6 w-[80%] ">
      {/* Chart Title */}
      <h2 className="text-md font-semibold  ">Top Selling Products</h2>

      {/* Product Table */}
      <div className="w-full">
        {/* Table Header */}
        <div className="flex justify-between items-center text-xs text-blackVariant2   border-b border-gray-200 pb-2 mb-2">
          <span className="w-1/3">Name</span>
          <span className="w-1/6 text-right">Price</span>
          <span className="w-1/6 text-right">Quantity</span>
          <span className="w-1/6 text-right">Amount</span>
        </div>

        {/* Table Rows */}
        {products.map((product, index) => (
          <div
            key={index}
            className="flex  text-xs justify-between  items-center py-2 border-b border-gray-100 last:border-b-0"
          >
            <div className="w-1/3  ">
              {product.name}
            </div>
            <div className="w-1/6 text-right ">
              {`$${product.price.toFixed(2)}`}
            </div>
            <div className="w-1/6 text-right ">
              {product.quantity}
            </div>
            <div className="w-1/6 text-right ">
              {`$${product.amount.toFixed(2)}`}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopSellingProducts;
