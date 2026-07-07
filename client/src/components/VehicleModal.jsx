import { useState, useEffect } from "react"

function VehicleModal({
  isOpen,
  onClose,
  onSave,
  editingVehicle,
}) {

  const [formData, setFormData] = useState({
    customer_id: "",
    plate_number: "",
    vehicle_type: "",
    model: "",
    brand: "",
    year: "",
  })

  useEffect(() => {

    if (editingVehicle) {

      setFormData(editingVehicle)

    } else {

      setFormData({
        customer_id: "",
        plate_number: "",
        vehicle_type: "",
        model: "",
        brand: "",
        year: "",
      })
    }

  }, [editingVehicle])

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {

    e.preventDefault()

    onSave(formData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white p-6 rounded-2xl w-[500px]">

        <h2 className="text-2xl font-bold mb-5">
          {editingVehicle ? "Edit Vehicle" : "Add Vehicle"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="customer_id"
            placeholder="Customer ID"
            value={formData.customer_id}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="plate_number"
            placeholder="Plate Number"
            value={formData.plate_number}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="vehicle_type"
            placeholder="Vehicle Type"
            value={formData.vehicle_type}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="model"
            placeholder="Model"
            value={formData.model}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="brand"
            placeholder="Brand"
            value={formData.brand}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="year"
            placeholder="Year"
            value={formData.year}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              className="bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              Save
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default VehicleModal