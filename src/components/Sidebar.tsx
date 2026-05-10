import {
  ActivityIcon,
  LayoutDashboard,
  Settings,
  Stethoscope,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "AI Doctors",
    path: "/dashboard/ai-doctors",
    icon: Stethoscope,
  },
  {
    name: "Reports",
    path: "/dashboard/reports",
    icon: ActivityIcon,
  },
  {
    name: "Settings",
    path: "/dashboard/settings",
    icon: Settings,
  },
];

const Sidebar = () => {
  const { pathname } = useLocation();

  return (
    <aside className="hidden w-64 p-4 lg:block">
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 rounded-lg p-2 transition-all ${
                isActive
                  ? "bg-green-500 text-white"
                  : "text-gray-700 hover:bg-green-100 dark:text-gray-300 dark:hover:bg-gray-800"
              }`}
            >
              <item.icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
