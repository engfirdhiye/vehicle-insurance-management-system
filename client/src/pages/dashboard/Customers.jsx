import { useEffect, useState } from "react";
import { FaEdit, FaPlus, FaSearch, FaTrash } from "react-icons/fa";
import API from "../../services/api";

const initialFormData = {
  user_id: "",
  full_name: "",
  email: "",
  password: "",
  phone: "",
  national_id: "",
  address: "",
};

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const getCustomers = async () => {
    try {
      const res = await API.get("/customers");
      setCustomers(res.data);
    } catch (error) {
      console.log(error);
      setMessage({ type: "error", text: "Failed to load customers." });
    }
  };

  useEffect(() => {
    let isMounted = true;

    API.get("/customers")
      .then((res) => {
        if (isMounted) {
          setCustomers(res.data);
        }
      })
      .catch((error) => {
        console.log(error);
        if (isMounted) {
          setMessage({ type: "error", text: "Failed to load customers." });
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const resetForm = () => {
    setFormData(initialFormData);
    setIsEditing(false);
    setSelectedId(null);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    try {
      setLoading(true);

      if (isEditing) {
        await API.put(`/customers/${selectedId}`, {
          user_id: formData.user_id,
          full_name: formData.full_name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          national_id: formData.national_id,
          address: formData.address,
        });
        setMessage({ type: "success", text: "Customer updated successfully." });
      } else {
        const registerRes = await API.post("/auth/register", {
          full_name: formData.full_name,
          email: formData.email,
          password: formData.password,
          role: "CUSTOMER",
        });

        const userId = registerRes.data?.user?.id || registerRes.data?.id;

        if (!userId) {
          throw new Error("Registration response did not include a user ID.");
        }

        await API.post("/customers", {
          user_id: userId,
          phone: formData.phone,
          national_id: formData.national_id,
          address: formData.address,
        });
        setMessage({ type: "success", text: "Customer saved successfully." });
      }

      resetForm();
      getCustomers();
    } catch (error) {
      console.log(error);
      setMessage({
        type: "error",
        text: error.response?.data?.message || "Customer action failed.",
      });
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (customer) => {
    setFormData({
      user_id: customer.user_id || "",
      full_name: customer.full_name || "",
      email: customer.email || "",
      password: "",
      phone: customer.phone || "",
      national_id: customer.national_id || "",
      address: customer.address || "",
    });
    setSelectedId(customer.id);
    setIsEditing(true);
    setMessage(null);
  };

  const deleteCustomer = async (id) => {
    if (window.confirm("Delete this customer?")) {
      try {
        await API.delete(`/customers/${id}`);
        setMessage({ type: "success", text: "Customer deleted successfully." });
        getCustomers();
      } catch (error) {
        console.log(error);
        setMessage({ type: "error", text: "Customer delete failed." });
      }
    }
  };

  const filteredCustomers = customers.filter((customer) => {
    const term = search.toLowerCase();

    return (
      customer.full_name?.toLowerCase().includes(term) ||
      customer.email?.toLowerCase().includes(term) ||
      customer.phone?.toLowerCase().includes(term) ||
      customer.national_id?.toLowerCase().includes(term) ||
      customer.address?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Customers</h1>
          <p className="mt-1 text-slate-500">Manage registered customers</p>
        </div>

        <div className="relative w-full lg:max-w-md">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search customer..."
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
              {isEditing ? "Edit Customer" : "Add Customer"}
            </h2>
            <p className="text-sm text-slate-500">
              {isEditing ? "Update selected customer details" : "Register a new customer"}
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

        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
          <input
            type="text"
            name="full_name"
            placeholder="Full Name"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
            value={formData.full_name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder={isEditing ? "Password (leave blank to keep current)" : "Password"}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
            value={formData.password}
            onChange={handleChange}
            required={!isEditing}
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="national_id"
            placeholder="National ID"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
            value={formData.national_id}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <div className="flex flex-col gap-3 md:col-span-2 md:flex-row">
            <button
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-900 px-6 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={loading}
            >
              {isEditing ? <FaEdit /> : <FaPlus />}
              {loading
                ? isEditing
                  ? "Updating Customer..."
                  : "Saving Customer..."
                : isEditing
                  ? "Update Customer"
                  : "Save Customer"}
            </button>

            {isEditing && (
              <button
                type="button"
                onClick={resetForm}
                className="flex flex-1 items-center justify-center rounded-2xl bg-slate-500 px-6 py-3 font-semibold text-white transition hover:bg-slate-600"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Full Name</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Email</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Phone</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">National ID</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Address</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="border-t border-slate-100 transition hover:bg-blue-50/40">
                  <td className="px-6 py-4 font-bold text-blue-900">{customer.full_name}</td>
                  <td className="px-6 py-4 text-slate-700">{customer.email}</td>
                  <td className="px-6 py-4 text-slate-700">{customer.phone}</td>
                  <td className="px-6 py-4 text-slate-700">{customer.national_id}</td>
                  <td className="px-6 py-4 text-slate-700">{customer.address}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <button
                        onClick={() => startEdit(customer)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-900 transition hover:bg-blue-200"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => deleteCustomer(customer.id)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-700 transition hover:bg-red-200"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Customers;



