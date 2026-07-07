import {
  LayoutDashboard,
  Users,
  Car,
  ShieldCheck,
  FileText,
  CreditCard,
  LogOut,
} from "lucide-react"
import { Link } from "react-router-dom"
function Sidebar() {

  return (
    <div className="w-[260px] h-screen bg-blue-700 text-white p-5 fixed">

      <h1 className="text-2xl font-bold mb-10">
        Insurance System
      </h1>

      <ul className="space-y-5">

       <li>

  <Link
    to="/dashboard"
    className="flex items-center gap-3 cursor-pointer hover:text-gray-200"
  >

    <LayoutDashboard size={20} />

    Dashboard

  </Link>

</li>

        <li>

  <Link
    to="/customers"
    className="flex items-center gap-3 cursor-pointer hover:text-gray-200"
  >

    <Users size={20} />

    Customers

  </Link>

</li>

        <Link
  to="/vehicles"
  className="flex items-center gap-3"
>
  <Car size={20} />
  Vehicles
</Link>

        <li className="flex items-center gap-3 cursor-pointer hover:text-gray-200">
          <ShieldCheck size={20} />
          Policies
        </li>

        <li className="flex items-center gap-3 cursor-pointer hover:text-gray-200">
          <FileText size={20} />
          Claims
        </li>

        <li className="flex items-center gap-3 cursor-pointer hover:text-gray-200">
          <CreditCard size={20} />
          Payments
        </li>

        <li className="flex items-center gap-3 cursor-pointer hover:text-gray-200 mt-10">
          <LogOut size={20} />
          Logout
        </li>

        

      </ul>

    </div>
  )
}

export default Sidebar