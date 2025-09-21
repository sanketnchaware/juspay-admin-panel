import React from "react";
import { Search, Plus, Filter, MoreHorizontal } from "lucide-react";

const DataGrid = () => {
  const data = [
    {
      id: "#CM9801",
      user: { name: "Natali Craig", avatar: "👩‍💼" },
      project: "Landing Page",
      address: "Meadow Lane Oakland",
      date: "Just now",
      status: "In Progress",
    },
    {
      id: "#CM9802",
      user: { name: "Kate Morrison", avatar: "👩‍💻" },
      project: "CRM Admin pages",
      address: "Larry San Francisco",
      date: "A minute ago",
      status: "Complete",
    },
    {
      id: "#CM9803",
      user: { name: "Drew Cano", avatar: "🔴" },
      project: "Client Project",
      address: "Bagwell Avenue Ocala",
      date: "1 hour ago",
      status: "Pending",
    },
    {
      id: "#CM9804",
      user: { name: "Orlando Diggs", avatar: "👨‍💼" },
      project: "Admin Dashboard",
      address: "Washburn Baton Rouge",
      date: "Yesterday",
      status: "Approved",
    },
    {
      id: "#CM9805",
      user: { name: "Andi Lane", avatar: "👩‍🦰" },
      project: "App Landing Page",
      address: "Nest Lane Olivette 📧",
      date: "Feb 2, 2023",
      status: "Rejected",
    },
    {
      id: "#CM9801",
      user: { name: "Natali Craig", avatar: "👩‍💼" },
      project: "Landing Page",
      address: "Meadow Lane Oakland",
      date: "Just now",
      status: "In Progress",
    },
    {
      id: "#CM9802",
      user: { name: "Kate Morrison", avatar: "👩‍💻" },
      project: "CRM Admin pages",
      address: "Larry San Francisco",
      date: "A minute ago",
      status: "Complete",
    },
    {
      id: "#CM9803",
      user: { name: "Drew Cano", avatar: "🔴" },
      project: "Client Project",
      address: "Bagwell Avenue Ocala",
      date: "1 hour ago",
      status: "Pending",
    },
    {
      id: "#CM9804",
      user: { name: "Orlando Diggs", avatar: "👨‍💼" },
      project: "Admin Dashboard",
      address: "Washburn Baton Rouge",
      date: "Yesterday",
      status: "Approved",
    },
    {
      id: "#CM9805",
      user: { name: "Andi Lane", avatar: "👩‍🦰" },
      project: "App Landing Page",
      address: "Nest Lane Olivette",
      date: "Feb 2, 2023",
      status: "Rejected",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Complete":
        return "bg-green-100 text-green-800 border-green-200";
      case "In Progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Approved":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "Rejected":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    const baseClasses = "w-2 h-2 rounded-full mr-2";
    switch (status) {
      case "Complete":
        return <div className={`${baseClasses} bg-green-500`}></div>;
      case "In Progress":
        return <div className={`${baseClasses} bg-blue-500`}></div>;
      case "Pending":
        return <div className={`${baseClasses} bg-yellow-500`}></div>;
      case "Approved":
        return <div className={`${baseClasses} bg-purple-500`}></div>;
      case "Rejected":
        return <div className={`${baseClasses} bg-red-500`}></div>;
      default:
        return <div className={`${baseClasses} bg-gray-500`}></div>;
    }
  };

  return (
    <div className="w-full bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-3 py-2 border-b border-gray-200 flex items-center justify-between flex-wrap gap-2 min-w-0">
        <div className="flex items-center space-x-1 flex-shrink-0">
          <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
            <Plus className="w-4 h-4 text-gray-600" />
          </button>
          <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
            <Filter className="w-4 h-4 text-gray-600" />
          </button>
          <div className="h-4 border-l border-gray-300"></div>
        </div>

        <div className="flex items-center space-x-2 flex-shrink-0">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-3 h-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="pl-7 pr-3 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent w-40"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-8">
                <input type="checkbox" className="rounded border-gray-300 w-3 h-3" />
              </th>
              <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
                Order ID
              </th>
              <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                User
              </th>
              <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Project
              </th>
              <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Address
              </th>
              <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-20">
                Date
              </th>
              <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                Status
              </th>
              <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-8"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="px-2 py-2 whitespace-nowrap w-8">
                  <input type="checkbox" className="rounded border-gray-300 w-3 h-3" />
                </td>
                <td className="px-2 py-2 whitespace-nowrap text-xs font-medium text-gray-900 w-16">
                  {row.id}
                </td>
                <td className="px-2 py-2 whitespace-nowrap">
                  <div className="flex items-center min-w-0">
                    <div className="flex-shrink-0 h-6 w-6">
                      <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center text-xs">
                        {row.user.avatar}
                      </div>
                    </div>
                    <div className="ml-2 min-w-0">
                      <div className="text-xs font-medium text-gray-900 truncate">
                        {row.user.name}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-2 py-2 text-xs text-gray-900">
                  <div className="truncate">{row.project}</div>
                </td>
                <td className="px-2 py-2 text-xs text-gray-900">
                  <div className="truncate">{row.address}</div>
                </td>
                <td className="px-2 py-2 whitespace-nowrap text-xs text-gray-500 w-20">
                  <div className="flex items-center">
                    <div className="w-3 h-3 mr-1 flex-shrink-0">📅</div>
                    <span className="truncate">{row.date}</span>
                  </div>
                </td>
                <td className="px-2 py-2 whitespace-nowrap w-24">
                  <div className="flex items-center">
                    {getStatusIcon(row.status)}
                    <span
                      className={`inline-flex px-1.5 py-0.5 text-xs font-medium rounded border ${getStatusColor(
                        row.status
                      )}`}
                    >
                      {row.status}
                    </span>
                  </div>
                </td>
                <td className="px-2 py-2 whitespace-nowrap text-right text-xs font-medium w-8">
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-3 py-2 border-t border-gray-200 flex items-center justify-between flex-wrap gap-2 min-w-0">
        <div className="text-xs text-gray-500 flex-shrink-0">
          Showing 1-10 of 100 results
        </div>
        <div className="flex items-center space-x-1 flex-shrink-0">
          <button className="px-2 py-1 text-xs text-gray-500 hover:text-gray-700 transition-colors">
            ‹
          </button>
          <button className="px-2 py-1 text-xs bg-blue-600 text-white rounded">
            1
          </button>
          <button className="px-2 py-1 text-xs text-gray-500 hover:text-gray-700 transition-colors">
            2
          </button>
          <button className="px-2 py-1 text-xs text-gray-500 hover:text-gray-700 transition-colors">
            3
          </button>
          <button className="px-2 py-1 text-xs text-gray-500 hover:text-gray-700 transition-colors">
            4
          </button>
          <button className="px-2 py-1 text-xs text-gray-500 hover:text-gray-700 transition-colors">
            5
          </button>
          <button className="px-2 py-1 text-xs text-gray-500 hover:text-gray-700 transition-colors">
            ›
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataGrid;