import { useEffect, useState } from "react";
import {
  FaClipboardList,
  FaEdit,
  FaPlus,
  FaSearch,
  FaTrash,
} from "react-icons/fa";
import API from "../../services/api";

const initialFormData = {
  policy_id: "",
  claim_number: "",
  claim_date: "",
  description: "",
  amount: "",
  status: "PENDING",
};

const statusStyles = {
  PENDING: "bg-yellow-100 text-yellow-700 ring-yellow-200",
  APPROVED: "bg-green-100 text-green-700 ring-green-200",
  REJECTED: "bg-red-100 text-red-700 ring-red-200",
};

const Claims = () => {
  const [claims, setClaims] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  const getClaims = async () => {
    try {
      setLoading(true);
      const res = await API.get("/claims");
      setClaims(res.data);
    } catch (error) {
      console.log(error);
      setMessage({ type: "error", text: "Failed to load claims." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    Promise.all([API.get("/claims"), API.get("/policies")])
      .then(([claimsRes, policiesRes]) => {
        if (isMounted) {
          setClaims(claimsRes.data);
          setPolicies(policiesRes.data);
        }
      })
      .catch((error) => {
        console.log(error);
        if (isMounted) {
          setMessage({ type: "error", text: "Failed to load claims or policies." });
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
        await API.put(`/claims/${selectedId}`, formData);
        setMessage({ type: "success", text: "Claim updated successfully." });
      } else {
        await API.post("/claims", formData);
        setMessage({ type: "success", text: "Claim saved successfully." });
      }

      resetForm();
      getClaims();
    } catch (error) {
      console.log(error);
      setMessage({ type: "error", text: "Claim action failed." });
    }
  };

  const toDateInput = (date) => {
    if (!date) {
      return "";
    }

    return new Date(date).toISOString().split("T")[0];
  };

  const startEdit = (claim) => {
    setFormData({
      policy_id: claim.policy_id ? String(claim.policy_id) : "",
      claim_number: claim.claim_number || "",
      claim_date: toDateInput(claim.claim_date),
      description: claim.description || "",
      amount: claim.amount || "",
      status: claim.status || "PENDING",
    });
    setSelectedId(claim.id);
    setIsEditing(true);
    setMessage(null);
  };

  const deleteClaim = async (id) => {
    if (window.confirm("Delete this claim?")) {
      try {
        await API.delete(`/claims/${id}`);
        setMessage({ type: "success", text: "Claim deleted successfully." });
        getClaims();
      } catch (error) {
        console.log(error);
        setMessage({ type: "error", text: "Claim delete failed." });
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

  const filteredClaims = claims.filter((claim) => {
    const term = search.toLowerCase();

    return (
      claim.claim_number?.toLowerCase().includes(term) ||
      claim.policy_number?.toLowerCase().includes(term) ||
      claim.plate_number?.toLowerCase().includes(term) ||
      claim.description?.toLowerCase().includes(term) ||
      claim.status?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-900">
            <FaClipboardList className="text-xl" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Claims</h1>
            <p className="mt-1 text-slate-500">Manage insurance claims</p>
          </div>
        </div>

        <div className="relative w-full lg:max-w-md">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search claim, policy, plate, description, or status..."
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
              {isEditing ? "Edit Claim" : "Add Claim"}
            </h2>
            <p className="text-sm text-slate-500">
              {isEditing ? "Update selected insurance claim" : "Register a new insurance claim"}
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
            <label className="text-sm font-semibold text-slate-700">Policy</label>
            <select
              name="policy_id"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.policy_id}
              onChange={handleChange}
              required
            >
              <option value="">Select policy</option>
              {policies.map((policy) => (
                <option key={policy.id} value={policy.id}>
                  {policy.policy_number} ({policy.plate_number})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Claim Number</label>
            <input
              type="text"
              name="claim_number"
              placeholder="Claim Number"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.claim_number}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Claim Date</label>
            <input
              type="date"
              name="claim_date"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.claim_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Amount</label>
            <input
              type="number"
              name="amount"
              placeholder="Amount"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Status</label>
            <select
              name="status"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="PENDING">PENDING</option>
              <option value="APPROVED">APPROVED</option>
              <option value="REJECTED">REJECTED</option>
            </select>
          </div>

          <div className="space-y-2 md:col-span-2 xl:col-span-3">
            <label className="text-sm font-semibold text-slate-700">Description</label>
            <textarea
              name="description"
              placeholder="Description"
              rows="4"
              className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex flex-col gap-3 md:col-span-2 md:flex-row xl:col-span-3">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-900 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800">
              {isEditing ? <FaEdit /> : <FaPlus />}
              {isEditing ? "Update Claim" : "Save Claim"}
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
            <h2 className="text-lg font-bold text-slate-900">Claims List</h2>
            <p className="text-sm text-slate-500">
              {filteredClaims.length} insurance claims
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Claim Number</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Policy Number</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Plate Number</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Claim Date</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Description</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Amount</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Status</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredClaims.map((claim) => (
                <tr key={claim.id} className="border-t border-slate-100 transition hover:bg-blue-50/40">
                  <td className="px-6 py-4 font-bold text-blue-900">{claim.claim_number}</td>
                  <td className="px-6 py-4 text-slate-700">{claim.policy_number}</td>
                  <td className="px-6 py-4 text-slate-700">{claim.plate_number}</td>
                  <td className="px-6 py-4 text-slate-700">{formatDate(claim.claim_date)}</td>
                  <td className="max-w-xs px-6 py-4 text-slate-700">
                    <span className="line-clamp-2">{claim.description}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-700">{formatAmount(claim.amount)}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${
                        statusStyles[claim.status] || statusStyles.PENDING
                      }`}
                    >
                      {claim.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <button
                        onClick={() => startEdit(claim)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-900 transition hover:bg-blue-200"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => deleteClaim(claim.id)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-700 transition hover:bg-red-200"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {!loading && filteredClaims.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center text-slate-500">
                    No claims found
                  </td>
                </tr>
              )}

              {loading && (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center text-slate-500">
                    Loading claims...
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

export default Claims;



