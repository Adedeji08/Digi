import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, TrendingUp, Users, BarChart3, ChevronDown, ChevronUp } from "lucide-react";

interface MenuItemProps {
  to: string;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
  subItems?: { label: string; to: string }[];
}

const MenuItem: React.FC<MenuItemProps> = ({ to, label, icon, onClick, subItems }) => {
  const location = useLocation();
  const active = location.pathname === to;
  const [isExpanded, setIsExpanded] = useState(false);

  const hasSubItems = subItems && subItems.length > 0;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (hasSubItems) {
      e.preventDefault();
      setIsExpanded(!isExpanded);
    }
    if (onClick) {
      onClick();
    }
  };

  return (
    <div className="block mt-3">
      <Link 
        to={to || "#"} 
        onClick={handleClick} 
        className="block"
      >
        <div
          className={`flex items-center justify-between gap-3 px-4 rounded-[8px] mx-4 py-3 text-sm font-medium transition-colors duration-200 ${
            active
              ? "bg-[#E0E7FF] text-[#4338CA] border-r-2 border-[#F1F5F9]"
              : "text-[#4B5563] hover:bg-[#E0E7FF] hover:text-gray-900"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className={`w-5 h-5 ${active ? "text-blue-600" : "text-gray-400"}`}>
              {icon}
            </span>
            <span>{label}</span>
          </div>
          {hasSubItems && (
            <span className="w-4 h-4 text-gray-400">
              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </span>
          )}
        </div>
      </Link>

      {hasSubItems && isExpanded && (
        <div className="ml-12 mt-2 space-y-2">
          {subItems.map((subItem, index) => (
            <Link 
              key={index} 
              to={subItem.to} 
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
            >
              {subItem.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const Menu: React.FC = () => {
  const userRole = localStorage.getItem("role");

  const learnerMenu: MenuItemProps[] = [
    {
      to: "/dashboard",
      icon: <LayoutDashboard size={20} />,
      label: "Home",
    },
    {
      to: "/#learning",
      icon: <TrendingUp size={20} />,
      label: "My learning",
    },
    {
      to: "/courses",
      icon: <Users size={20} />,
      label: "Explore",
      subItems: [
        { label: "Courses", to: "/courses" },
        { label: "Degrees", to: "/#degrees" },
        { label: "Professional certificate", to: "/#certificates" },
        { label: "Categories", to: "/#categories" },
      ],
    },
    {
      to: "/#career-path",
      icon: <BarChart3 size={20} />,
      label: "Career path",
    },
  ];

  const educatorMenu: MenuItemProps[] = [
    {
      to: "/",
      icon: <LayoutDashboard size={20} />,
      label: "Dashboard",
    },
    {
      to: "/courses",
      icon: <TrendingUp size={20} />,
      label: "My courses",
    },
    {
      to: "/#live",
      icon: <Users size={20} />,
      label: "Live classes",
    },
    {
      to: "/#analytics",
      icon: <BarChart3 size={20} />,
      label: "Analytics",
    },
  ];

  const menuToRender = userRole === "learner" ? learnerMenu : educatorMenu;

  return (
    <nav className="space-y-1">
      {menuToRender.map((item, index) => (
        <MenuItem
          key={index}
          to={item.to}
          label={item.label}
          icon={item.icon}
          onClick={item.onClick}
          subItems={item.subItems}
        />
      ))}
    </nav>
  );
};

export default Menu;