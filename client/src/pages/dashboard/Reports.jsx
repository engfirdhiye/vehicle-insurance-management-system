import { useEffect, useState } from "react";
import {
  FaCar,
  FaChartBar,
  FaClipboardList,
  FaFileContract,
  FaMoneyBillWave,
  FaUsers,
} from "react-icons/fa";
import API from "../../services/api";

const initialReport = {
  total_customers: 0,
  total_vehicles: 0,
  active_policies: 0,
  pending_claims: 0,
  total_payments: 0,
};

const Reports = () => {
  const [report, setReport] = useState(initialReport);
  const [loading, setLoading] = useState(true);

  const getDashboardReport = async () => {
    try {
      setLoading(true);
      const res = await API.get("/reports/dashboard");
      setReport(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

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
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const formatNumber = (value) => {
    return Number(value || 0).toLocaleString();
  };

  const formatMoney = (value) => {
    return Number(value || 0).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const reportCards = [
    {
      title: "Total Customers",
      value: formatNumber(report.total_customers),
      icon: <FaUsers />,
      description: "Registered insurance customers",
    },
    {
      title: "Total Vehicles",
      value: formatNumber(report.total_vehicles),
      icon: <FaCar />,
      description: "Vehicles currently in the system",
    },
    {
      title: "Active Policies",
      value: formatNumber(report.active_policies),
      icon: <FaFileContract />,
      description: "Policies with active coverage",
    },
    {
      title: "Pending Claims",
      value: formatNumber(report.pending_claims),
      icon: <FaClipboardList />,
      description: "Claims waiting for review",
    },
    {
      title: "Total Payments",
      value: formatMoney(report.total_payments),
      icon: <FaMoneyBillWave />,
      description: "Paid premium payment total",
    },
  ];

  const summaryRows = [
    {
      name: "Customer Portfolio",
      value: formatNumber(report.total_customers),
      description: "Total customer profiles registered for insurance services.",
    },
    {
      name: "Vehicle Coverage",
      value: formatNumber(report.total_vehicles),
      description: "Vehicles linked to customers and available for policy coverage.",
    },
    {
      name: "Policy Performance",
      value: formatNumber(report.active_policies),
      description: "Active policies contributing to current insurance coverage.",
    },
    {
      name: "Claims Workload",
      value: formatNumber(report.pending_claims),
      description: "Pending claim requests that need operational follow-up.",
    },
    {
      name: "Payment Collection",
      value: formatMoney(report.total_payments),
      description: "Total collected premium payments marked as paid.",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-900">
            <FaChartBar className="text-xl" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Reports</h1>
            <p className="mt-1 text-slate-500">
              View system statistics and insurance performance
            </p>
          </div>
        </div>

        <button
          onClick={getDashboardReport}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-900 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={loading}
        >
          <FaChartBar />
          {loading ? "Refreshing..." : "Refresh Reports"}
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
        {reportCards.map((card) => (
          <div
            key={card.title}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-xl text-blue-900">
                {card.icon}
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                Live
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-500">{card.title}</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">{card.value}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">{card.description}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1.4fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-900 text-white">
            <FaChartBar />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Report Summary</h2>
          <p className="mt-3 leading-7 text-slate-600">
            The dashboard report gives a quick view of customer growth, vehicle
            registrations, active insurance coverage, claim workload, and paid
            premium collections.
          </p>
          <div className="mt-6 rounded-2xl bg-blue-50 p-5">
            <p className="text-sm font-semibold text-blue-900">
              Current paid premium total
            </p>
            <p className="mt-2 text-3xl font-bold text-blue-950">
              {formatMoney(report.total_payments)}
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-5">
            <h2 className="text-lg font-bold text-slate-900">System Summary</h2>
            <p className="text-sm text-slate-500">Key system performance indicators</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px]">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                    Report Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                    Value
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody>
                {summaryRows.map((row) => (
                  <tr key={row.name} className="border-t border-slate-100 transition hover:bg-blue-50/40">
                    <td className="px-6 py-4 font-bold text-blue-900">{row.name}</td>
                    <td className="px-6 py-4 font-semibold text-slate-900">{row.value}</td>
                    <td className="px-6 py-4 text-slate-600">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;


