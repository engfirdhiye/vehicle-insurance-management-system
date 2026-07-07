import { useEffect, useState } from "react";
import {
  FaEdit,
  FaFileContract,
  FaPlus,
  FaSearch,
  FaTrash,
} from "react-icons/fa";
import API from "../../services/api";

const initialFormData = {
  vehicle_id: "",
  policy_number: "",
  insurance_type: "",
  start_date: "",
  end_date: "",
  premium_amount: "",
  status: "ACTIVE",
};

const statusStyles = {
  ACTIVE: "bg-green-100 text-green-700 ring-green-200",
  EXPIRED: "bg-red-100 text-red-700 ring-red-200",
  CANCELLED: "bg-slate-100 text-slate-700 ring-slate-200",
};

const Policies = () => {
  const [policies, setPolicies] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  const getPolicies = async () => {
    try {
      setLoading(true);
      const res = await API.get("/policies");
      setPolicies(res.data);
    } catch (error) {
      console.log(error);
      setMessage({ type: "error", text: "Failed to load policies." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    Promise.all([API.get("/policies"), API.get("/vehicles")])
      .then(([policiesRes, vehiclesRes]) => {
        if (isMounted) {
          setPolicies(policiesRes.data);
          setVehicles(vehiclesRes.data);
        }
      })
      .catch((error) => {
        console.log(error);
        if (isMounted) {
          setMessage({ type: "error", text: "Failed to load policies or vehicles." });
        }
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setIsEditing(false);
    setSelectedId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditing) {
        await API.put(`/policies/${selectedId}`, formData);
        setMessage({ type: "success", text: "Policy updated successfully." });
      } else {
        await API.post("/policies", formData);
        setMessage({ type: "success", text: "Policy saved successfully." });
      }

      resetForm();
      getPolicies();
    } catch (error) {
      console.log(error);
      setMessage({ type: "error", text: "Policy action failed." });
    }
  };

  const toDateInput = (date) => {
    if (!date) {
      return "";
    }

    return new Date(date).toISOString().split("T")[0];
  };

  const startEdit = (policy) => {
    setFormData({
      vehicle_id: policy.vehicle_id ? String(policy.vehicle_id) : "",
      policy_number: policy.policy_number || "",
      insurance_type: policy.insurance_type || "",
      start_date: toDateInput(policy.start_date),
      end_date: toDateInput(policy.end_date),
      premium_amount: policy.premium_amount || "",
      status: policy.status || "ACTIVE",
    });
    setSelectedId(policy.id);
    setIsEditing(true);
    setMessage(null);
  };

  const deletePolicy = async (id) => {
    if (window.confirm("Delete this policy?")) {
      try {
        await API.delete(`/policies/${id}`);
        setMessage({ type: "success", text: "Policy deleted successfully." });
        getPolicies();
      } catch (error) {
        console.log(error);
        setMessage({ type: "error", text: "Policy delete failed." });
      }
    }
  };

  const formatDate = (date) => {
    if (!date) {
      return "";
    }

    return new Date(date).toLocaleDateString();
  };

  const formatAmount = (amount) => {
    if (!amount) {
      return "";
    }

    return Number(amount).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const filteredPolicies = policies.filter((policy) => {
    const term = search.toLowerCase();

    return (
      policy.policy_number?.toLowerCase().includes(term) ||
      policy.plate_number?.toLowerCase().includes(term) ||
      policy.owner_name?.toLowerCase().includes(term) ||
      policy.insurance_type?.toLowerCase().includes(term) ||
      policy.status?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-900">
            <FaFileContract className="text-xl" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Policies</h1>
            <p className="mt-1 text-slate-500">Manage insurance policies</p>
          </div>
        </div>

        <div className="relative w-full lg:max-w-md">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search policy, plate, owner, type, or status..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-slate-700 shadow-sm outline-none transition focus:border-blue-700 focus:ring-4 focus:ring-blue-100"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-900 text-white">
            <FaPlus />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {isEditing ? "Edit Policy" : "Add Policy"}
            </h2>
            <p className="text-sm text-slate-500">
              {isEditing ? "Update selected insurance policy" : "Create a new insurance policy"}
            </p>
          </div>
        </div>

        {message && (
          <div
            className={`mb-5 rounded-2xl px-4 py-3 text-sm font-semibold ${
              message.type === "success"
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Vehicle</label>
            <select
              name="vehicle_id"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.vehicle_id}
              onChange={handleChange}
              required
            >
              <option value="">Select vehicle</option>
              {vehicles.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.id}>
                  {vehicle.plate_number} ({vehicle.owner_name})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Policy Number</label>
            <input
              type="text"
              name="policy_number"
              placeholder="Policy Number"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.policy_number}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Insurance Type</label>
            <input
              type="text"
              name="insurance_type"
              placeholder="Insurance Type"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.insurance_type}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Start Date</label>
            <input
              type="date"
              name="start_date"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.start_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">End Date</label>
            <input
              type="date"
              name="end_date"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.end_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Premium Amount</label>
            <input
              type="number"
              name="premium_amount"
              placeholder="Premium Amount"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.premium_amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2 md:col-span-2 xl:col-span-3">
            <label className="text-sm font-semibold text-slate-700">Status</label>
            <select
              name="status"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="ACTIVE">ACTIVE</option>
              <option value="EXPIRED">EXPIRED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
          </div>

          <div className="flex flex-col gap-3 md:col-span-2 md:flex-row xl:col-span-3">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-900 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800">
              {isEditing ? <FaEdit /> : <FaPlus />}
              {isEditing ? "Update Policy" : "Save Policy"}
            </button>

            {isEditing && (
              <button
                type="button"
                onClick={resetForm}
                className="flex flex-1 items-center justify-center rounded-2xl bg-slate-500 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-slate-600"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Policies List</h2>
            <p className="text-sm text-slate-500">
              {filteredPolicies.length} insurance policies
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Policy Number</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Plate Number</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Owner Name</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Insurance Type</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Start Date</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">End Date</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Premium Amount</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Status</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPolicies.map((policy) => (
                <tr key={policy.id} className="border-t border-slate-100 transition hover:bg-blue-50/40">
                  <td className="px-6 py-4 font-bold text-blue-900">{policy.policy_number}</td>
                  <td className="px-6 py-4 text-slate-700">{policy.plate_number}</td>
                  <td className="px-6 py-4 text-slate-700">{policy.owner_name}</td>
                  <td className="px-6 py-4 text-slate-700">{policy.insurance_type}</td>
                  <td className="px-6 py-4 text-slate-700">{formatDate(policy.start_date)}</td>
                  <td className="px-6 py-4 text-slate-700">{formatDate(policy.end_date)}</td>
                  <td className="px-6 py-4 text-slate-700">{formatAmount(policy.premium_amount)}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${
                        statusStyles[policy.status] || statusStyles.CANCELLED
                      }`}
                    >
                      {policy.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <button
                        onClick={() => startEdit(policy)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-900 transition hover:bg-blue-200"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => deletePolicy(policy.id)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-700 transition hover:bg-red-200"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {!loading && filteredPolicies.length === 0 && (
                <tr>
                  <td colSpan="9" className="px-6 py-12 text-center text-slate-500">
                    No policies found
                  </td>
                </tr>
              )}

              {loading && (
                <tr>
                  <td colSpan="9" className="px-6 py-12 text-center text-slate-500">
                    Loading policies...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Policies;



