import { useEffect, useState } from "react";
import {
  FaCar,
  FaFileContract,
  FaMoneyBillWave,
  FaUsers,
} from "react-icons/fa";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import API from "../../services/api";
import DashboardCard from "../../components/DashboardCard";

const policiesOverviewData = [
  { month: "Jan", activePolicies: 42, expiredPolicies: 8 },
  { month: "Feb", activePolicies: 55, expiredPolicies: 10 },
  { month: "Mar", activePolicies: 61, expiredPolicies: 13 },
  { month: "Apr", activePolicies: 74, expiredPolicies: 16 },
  { month: "May", activePolicies: 88, expiredPolicies: 18 },
  { month: "Jun", activePolicies: 96, expiredPolicies: 21 },
];

const paymentsOverviewData = [
  { month: "Jan", payments: 12000 },
  { month: "Feb", payments: 18500 },
  { month: "Mar", payments: 16200 },
  { month: "Apr", payments: 24100 },
  { month: "May", payments: 28600 },
  { month: "Jun", payments: 32400 },
];

const Dashboard = () => {
  const [report, setReport] = useState({
    total_customers: 0,
    total_vehicles: 0,
    active_policies: 0,
    total_payments: 0,
  });

  useEffect(() => {
    let isMounted = true;

    API.get("/reports/dashboard")
      .then((res) => {
        if (isMounted) {
          setReport(res.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-800">
        Overview
      </h1>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <DashboardCard
          title="Total Customers"
          value={report.total_customers}
          icon={<FaUsers />}
        />

        <DashboardCard
          title="Total Vehicles"
          value={report.total_vehicles}
          icon={<FaCar />}
        />

        <DashboardCard
          title="Active Policies"
          value={report.active_policies}
          icon={<FaFileContract />}
        />

        <DashboardCard
          title="Total Payments"
          value={`$${report.total_payments}`}
          icon={<FaMoneyBillWave />}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900">
              Policies Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Active and expired policies by month
            </p>
          </div>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={policiesOverviewData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="activePolicies"
                  name="Active Policies"
                  stroke="#1d4ed8"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="expiredPolicies"
                  name="Expired Policies"
                  stroke="#38bdf8"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900">
              Payments Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Monthly premium payments collected
            </p>
          </div>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={paymentsOverviewData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="payments"
                  name="Payments"
                  fill="#1d4ed8"
                  radius={[10, 10, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
