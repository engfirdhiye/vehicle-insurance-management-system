import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaCarSide,
  FaTachometerAlt,
  FaUsers,
  FaCar,
  FaFileContract,
  FaClipboardList,
  FaMoneyBillWave,
  FaFolderOpen,
  FaChartBar,
  FaSignOutAlt,
  FaTimes,
} from "react-icons/fa";

const Sidebar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const role = user.role || "CUSTOMER";

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const menu = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaTachometerAlt />,
      roles: ["ADMIN", "OFFICER", "CUSTOMER"],
    },
    {
      name: "Customers",
      path: "/dashboard/customers",
      icon: <FaUsers />,
      roles: ["ADMIN", "OFFICER"],
    },
    {
      name: "Vehicles",
      path: "/dashboard/vehicles",
      icon: <FaCar />,
      roles: ["ADMIN", "OFFICER", "CUSTOMER"],
    },
    {
      name: "Policies",
      path: "/dashboard/policies",
      icon: <FaFileContract />,
      roles: ["ADMIN", "OFFICER", "CUSTOMER"],
    },
    {
      name: "Claims",
      path: "/dashboard/claims",
      icon: <FaClipboardList />,
      roles: ["ADMIN", "OFFICER", "CUSTOMER"],
    },
    {
      name: "Payments",
      path: "/dashboard/payments",
      icon: <FaMoneyBillWave />,
      roles: ["ADMIN", "OFFICER", "CUSTOMER"],
    },
    {
      name: "Documents",
      path: "/dashboard/documents",
      icon: <FaFolderOpen />,
      roles: ["ADMIN", "OFFICER", "CUSTOMER"],
    },
    {
      name: "Reports",
      path: "/dashboard/reports",
      icon: <FaChartBar />,
      roles: ["ADMIN"],
    },
  ];

  const allowedMenu = menu.filter((item) => item.roles.includes(role));

  const renderMenu = () => (
    <nav className="flex-1 space-y-1 px-4 py-5">
      {allowedMenu.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          end={item.path === "/dashboard"}
          onClick={() => setIsOpen(false)}
          className={({ isActive }) =>
            `group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
              isActive
                ? "bg-white text-blue-950 shadow-lg shadow-blue-950/20"
                : "text-blue-100 hover:bg-blue-900/80 hover:text-white"
            }`
          }
        >
          <span className="text-lg transition-transform duration-200 group-hover:scale-110">
            {item.icon}
          </span>
          <span>{item.name}</span>
        </NavLink>
      ))}
    </nav>
  );

  return (
    <>
      <div className="hidden w-[260px] shrink-0 md:block" />

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-950 text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-900 md:hidden"
        aria-label="Open sidebar"
      >
        <FaBars />
      </button>

      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
          aria-label="Close sidebar overlay"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-blue-950 text-white shadow-2xl shadow-blue-950/30 transition-transform duration-300 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-blue-900 px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-950 shadow-sm">
              <FaCarSide className="text-2xl" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide">Motor Cover</h1>
              <p className="text-xs font-medium text-blue-200">Insurance System</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-blue-100 transition hover:bg-blue-900 hover:text-white md:hidden"
            aria-label="Close sidebar"
          >
            <FaTimes />
          </button>
        </div>

        {renderMenu()}

        <div className="border-t border-blue-900 p-4">
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-2xl bg-red-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-red-950/20 transition hover:bg-red-700"
          >
            <FaSignOutAlt className="text-lg" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
