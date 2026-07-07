import { useEffect, useState } from "react"
import API from "../services/api"

import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import StatsCard from "../components/StatsCard"

function Dashboard() {

  const [stats, setStats] = useState({
    customers: 0,
    vehicles: 0,
    policies: 0,
    claims: 0,
  })

  useEffect(() => {

    fetchStats()

  }, [])

  const fetchStats = async () => {

    try {

      const res = await API.get("/dashboard/stats")

      setStats(res.data)

    } catch (error) {

      console.log(error)
    }
  }

  return (
    <div className="flex bg-slate-100">

      <Sidebar />

      <div className="ml-[260px] flex-1 p-6 min-h-screen">

        <Navbar />

        {/* Stats */}
        <div className="grid grid-cols-4 gap-5 mt-6">

          <StatsCard
            title="Customers"
            value={stats.customers}
          />

          <StatsCard
            title="Vehicles"
            value={stats.vehicles}
          />

          <StatsCard
            title="Policies"
            value={stats.policies}
          />

          <StatsCard
            title="Claims"
            value={stats.claims}
          />

        </div>

        {/* Table */}
        <div className="bg-white mt-8 p-6 rounded-2xl shadow-sm">

          <h2 className="text-xl font-bold mb-5">
            Recent Activities
          </h2>

          <table className="w-full">

            <thead>
              <tr className="text-left border-b">
                <th className="pb-3">Customer</th>
                <th className="pb-3">Vehicle</th>
                <th className="pb-3">Policy</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>

            <tbody>

              <tr className="border-b">
                <td className="py-4">Ahmed Ali</td>
                <td>Toyota Corolla</td>
                <td>Comprehensive</td>
                <td>
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                    Active
                  </span>
                </td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  )
}

export default Dashboard