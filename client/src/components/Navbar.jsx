import { FaBell, FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  return (
    <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      <div>
        <h2 className="font-bold text-xl text-slate-800">Dashboard</h2>
        <p className="text-sm text-slate-500">Vehicle Insurance Management</p>
      </div>

      <div className="flex items-center gap-5">
        <FaBell className="text-slate-500 text-xl" />

        <div className="flex items-center gap-3">
          <FaUserCircle className="text-3xl text-blue-900" />
          <div>
            <p className="font-semibold text-slate-700">
              {user.full_name || "Admin User"}
            </p>
            <p className="text-xs text-slate-500">{user.role || "ADMIN"}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
