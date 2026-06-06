import { useEffect, useState } from "react";
import { FaCar, FaEdit, FaPlus, FaSearch, FaTrash } from "react-icons/fa";
import API from "../../services/api";

const initialFormData = {
  customer_id: "",
  plate_number: "",
  chassis_number: "",
  engine_number: "",
  brand: "",
  model: "",
  vehicle_year: "",
  color: "",
  vehicle_type: "",
};

const formFields = [
  { name: "plate_number", label: "Plate Number" },
  { name: "chassis_number", label: "Chassis Number" },
  { name: "engine_number", label: "Engine Number" },
  { name: "brand", label: "Brand" },
  { name: "model", label: "Model" },
  { name: "vehicle_year", label: "Vehicle Year", type: "number" },
  { name: "color", label: "Color" },
  { name: "vehicle_type", label: "Vehicle Type" },
];

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  const getVehicles = async () => {
    try {
      setLoading(true);
      const res = await API.get("/vehicles");
      setVehicles(res.data);
    } catch (error) {
      console.log(error);
      setMessage({ type: "error", text: "Failed to load vehicles." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    Promise.all([API.get("/vehicles"), API.get("/customers")])
      .then(([vehiclesRes, customersRes]) => {
        if (isMounted) {
          setVehicles(vehiclesRes.data);
          setCustomers(customersRes.data);
        }
      })
      .catch((error) => {
        console.log(error);
        if (isMounted) {
          setMessage({ type: "error", text: "Failed to load vehicles or customers." });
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
      const payload = {
        ...formData,
        customer_id: formData.customer_id,
      };

      if (isEditing) {
        await API.put(`/vehicles/${selectedId}`, payload);
        setMessage({ type: "success", text: "Vehicle updated successfully." });
      } else {
        await API.post("/vehicles", payload);
        setMessage({ type: "success", text: "Vehicle saved successfully." });
      }

      resetForm();
      getVehicles();
    } catch (error) {
      console.log(error);
      setMessage({ type: "error", text: "Vehicle action failed." });
    }
  };

  const startEdit = (vehicle) => {
    setFormData({
      customer_id: vehicle.customer_id ? String(vehicle.customer_id) : "",
      plate_number: vehicle.plate_number || "",
      chassis_number: vehicle.chassis_number || "",
      engine_number: vehicle.engine_number || "",
      brand: vehicle.brand || "",
      model: vehicle.model || "",
      vehicle_year: vehicle.vehicle_year || "",
      color: vehicle.color || "",
      vehicle_type: vehicle.vehicle_type || "",
    });
    setSelectedId(vehicle.id);
    setIsEditing(true);
    setMessage(null);
  };

  const deleteVehicle = async (id) => {
    if (window.confirm("Delete this vehicle?")) {
      try {
        await API.delete(`/vehicles/${id}`);
        setMessage({ type: "success", text: "Vehicle deleted successfully." });
        getVehicles();
      } catch (error) {
        console.log(error);
        setMessage({ type: "error", text: "Vehicle delete failed." });
      }
    }
  };

  const filteredVehicles = vehicles.filter((vehicle) => {
    const term = search.toLowerCase();

    return (
      vehicle.plate_number?.toLowerCase().includes(term) ||
      vehicle.brand?.toLowerCase().includes(term) ||
      vehicle.model?.toLowerCase().includes(term) ||
      vehicle.owner_name?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-900">
              <FaCar className="text-xl" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Vehicles</h1>
              <p className="mt-1 text-slate-500">Manage registered vehicles</p>
            </div>
          </div>
        </div>

        <div className="relative w-full lg:max-w-md">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search plate, brand, model, or owner..."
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
              {isEditing ? "Edit Vehicle" : "Add Vehicle"}
            </h2>
            <p className="text-sm text-slate-500">
              {isEditing ? "Update selected vehicle details" : "Register a customer vehicle"}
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
            <label className="text-sm font-semibold text-slate-700">Customer</label>
            <select
              name="customer_id"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.customer_id}
              onChange={handleChange}
              required
            >
              <option value="">Select customer</option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.full_name} ({customer.email})
                </option>
              ))}
            </select>
          </div>

          {formFields.map((field) => (
            <div key={field.name} className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">
                {field.label}
              </label>
              <input
                type={field.type || "text"}
                name={field.name}
                placeholder={field.label}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
                value={formData[field.name]}
                onChange={handleChange}
                required
              />
            </div>
          ))}

          <div className="flex flex-col gap-3 md:col-span-2 md:flex-row xl:col-span-3">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-900 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800">
              {isEditing ? <FaEdit /> : <FaPlus />}
              {isEditing ? "Update Vehicle" : "Save Vehicle"}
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
            <h2 className="text-lg font-bold text-slate-900">Vehicles List</h2>
            <p className="text-sm text-slate-500">
              {filteredVehicles.length} registered vehicles
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                  Plate Number
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                  Owner Name
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                  Brand
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                  Model
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                  Year
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                  Color
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                  Type
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredVehicles.map((vehicle) => (
                <tr key={vehicle.id} className="border-t border-slate-100 transition hover:bg-blue-50/40">
                  <td className="px-6 py-4 font-bold text-blue-900">
                    {vehicle.plate_number}
                  </td>
                  <td className="px-6 py-4 text-slate-700">
                    {vehicle.owner_name}
                  </td>
                  <td className="px-6 py-4 text-slate-700">{vehicle.brand}</td>
                  <td className="px-6 py-4 text-slate-700">{vehicle.model}</td>
                  <td className="px-6 py-4 text-slate-700">
                    {vehicle.vehicle_year}
                  </td>
                  <td className="px-6 py-4 text-slate-700">{vehicle.color}</td>
                  <td className="px-6 py-4 text-slate-700">
                    {vehicle.vehicle_type}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <button
                        onClick={() => startEdit(vehicle)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-900 transition hover:bg-blue-200"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => deleteVehicle(vehicle.id)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-700 transition hover:bg-red-200"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {!loading && filteredVehicles.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center text-slate-500">
                    No vehicles found
                  </td>
                </tr>
              )}

              {loading && (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center text-slate-500">
                    Loading vehicles...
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

export default Vehicles;



