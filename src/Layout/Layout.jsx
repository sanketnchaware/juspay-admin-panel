import React, { useState } from "react";
import {
  Menu,
  X,
  Home,
  Users,
  Settings,
  ChevronDown,
  ChevronRight,
  ShoppingCart,
  FolderOpen,
  BookOpen,
  User,
  FileText,
  Eye,
  Target,
  UserPlus,
  Building2,
  MessageSquare,
  Outdent,
  Star,
} from "lucide-react";
import { Outlet, useLocation, Link } from "react-router-dom";
import NotificationPanel from "../Components/NotificationPanel";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [expandedModules, setExpandedModules] = useState({});
  const location = useLocation();

  const toggleModule = (moduleId) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const menuItems = [
    // Favorites Section
    // {
    //   id: "favorites",
    //   title: "Favorites",
    //   icon: <Eye size={18} />,
    //   isSection: true,
    // },
    // {
    //   id: "overview",
    //   title: "Overview",
    //   icon: <Home size={18} />,
    //   link: "/overview",
    // },
    // {
    //   id: "projects",
    //   title: "Projects",
    //   icon: <FolderOpen size={18} />,
    //   link: "/projects",
    // },

    // Dash Section
    {
      id: "dash-section",
      title: "Dashboard",
      icon: null,
      isSection: true,
    },
    {
      id: "default",
      title: "Default",
      icon: <Home size={18} />,
      link: "/default",
    },
    {
      id: "ecommerce",
      title: "eCommerce",
      icon: <ShoppingCart size={18} />,
      link: "/ecommerce",
    },
    {
      id: "projects-dash",
      title: "Projects",
      icon: <FolderOpen size={18} />,
      link: "/projects-dash",
    },
    {
      id: "courses",
      title: "Online Courses",
      icon: <BookOpen size={18} />,
      link: "/courses",
    },

    // Pages Section
    {
      id: "pages-section",
      title: "Pages",
      icon: null,
      isSection: true,
    },
    {
      id: "user-profile",
      title: "User Profile",
      icon: <User size={18} />,
      hasSubmenu: true,
      subItems: [
        { title: "Overview", link: "/profile/overview" },
        { title: "Projects", link: "/profile/projects" },
        { title: "Campaigns", link: "/profile/campaigns" },
        { title: "Documents", link: "/profile/documents" },
        { title: "Followers", link: "/profile/followers" },
      ],
    },
    {
      id: "orders",
      title: "Orders",
      icon: <UserPlus size={18} />,
      link: "/orders",
    },
    {
      id: "corporate",
      title: "Corporate",
      icon: <Building2 size={18} />,
      link: "/corporate",
    },
    {
      id: "blog",
      title: "Blog",
      icon: <FileText size={18} />,
      link: "/blog",
    },
    {
      id: "social",
      title: "Social",
      icon: <MessageSquare size={18} />,
      link: "/social",
    },
  ];

  const MenuItem = ({ item }) => {
    const isExpanded = expandedModules[item.id];
    const isActive = location.pathname === item.link; // exact match

    if (item.isSection) {
      return (
        isSidebarOpen && (
          <h3 className="  pl-6  text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 mt-3">
            {item.title}
          </h3>
        )
      );
    }

    if (item.hasSubmenu) {
      return (
        <div className="space-y-1   pl-4  ">
          <button
            onClick={() => toggleModule(item.id)}
            className={`w-full flex items-center justify-between p-2 rounded transition ${
              isSidebarOpen ? "justify-start" : "justify-center"
            } ${isActive ? "bg-gray-700" : "hover:bg-gray-700"}`}
          >
            <div className="flex items-center space-x-3">
              {item.icon}
              {isSidebarOpen && (
                <span className="text-sm font-medium">{item.title}</span>
              )}
            </div>
            {isSidebarOpen &&
              (isExpanded ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              ))}
          </button>

          {isExpanded && isSidebarOpen && (
            <div className="ml-4 space-y-1 border-l border-gray-600 pl-4">
              {item.subItems.map((subItem, index) => {
                const isSubActive = location.pathname === subItem.link;
                return (
                  <Link
                    key={index}
                    to={subItem.link}
                    className={`block py-2 px-3 text-sm rounded transition ${
                      isSubActive
                        ? "bg-gray-700"
                        : "text-gray-300 hover:bg-gray-700"
                    }`}
                  >
                    {subItem.title}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    // Regular item
    return (
      <Link
        to={item.link}
        className={`flex relative  pl-6  items-center space-x-3 p-2 rounded-lg transition ${
          isSidebarOpen ? "justify-start" : "justify-center"
        } ${isActive ? "bg-menuitem" : "hover:bg-gray-700"}`}
      >
        {isActive ? (
          <div className="absolute bg-black  left-0 top-0 bottom-0 m-auto h-[60%] rounded-full w-1 "></div>
        ) : null}

        {item.icon}
        {isSidebarOpen && (
          <span className="text-sm font-medium">{item.title}</span>
        )}
      </Link>
    );
  };

  return (
    <div className="flex h-screen">
      <aside
        className={`  ${
          isSidebarOpen ? "w-64" : "w-16"
        } bg-accent-10  flex flex-col transition-all duration-300 shadow-lg`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 ">
          <div className="flex items-center space-x-2">
            <img src="/images/profile.webp" alt="" />
            {isSidebarOpen && <span className=" text-lg">ByeWind</span>}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4  space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <header className="h-14 bg-white shadow flex items-center justify-between px-6">
          <div className="flex  gap-4 items-center">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className=" rounded hover:bg-gray-700 transition"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <Star />
            <h1 className="text-lg ">Dashboards / Default</h1>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-200 rounded-full">
              <Settings size={18} />
            </button>
            <img
              src="/images/profile.webp"
              alt="User"
              className="w-8 h-8 rounded-full"
            />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      <NotificationPanel />
    </div>
  );
};

export default Layout;
