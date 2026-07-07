import { useEffect, useState } from "react"

import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import VehicleModal from "../components/VehicleModal"

import API from "../services/api"

function Vehicles() {

  const [vehicles, setVehicles] = useState([])

  const [search, setSearch] = useState("")

  const [isModalOpen, setIsModalOpen] = useState(false)

  const [editingVehicle, setEditingVehicle] = useState(null)

  const user = JSON.parse(localStorage.getItem("user"))

  useEffect(() => {

    fetchVehicles()

  }, [])

  const fetchVehicles = async () => {

    try {

      const res = await API.get("/vehicles")

      setVehicles(res.data)

    } catch (error) {

      console.log(error)
    }
  }

  const handleAddVehicle = async (formData) => {

    try {

      await API.post("/vehicles", formData)

      fetchVehicles()

      setIsModalOpen(false)

    } catch (error) {

      console.log(error)
    }
  }

  const handleDelete = async (id) => {

    if (!window.confirm("Delete vehicle?")) return

    try {

      await API.delete(`/vehicles/${id}`)

      fetchVehicles()

    } catch (error) {

      console.log(error)
    }
  }

  const filteredVehicles = vehicles.filter((vehicle) =>
    vehicle.plate_number
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="flex bg-slate-100">

      <Sidebar />

      <div className="ml-[260px] flex-1 p-6 min-h-screen">

        <Navbar />

        <div className="bg-white mt-6 p-6 rounded-2xl shadow-sm">

          <div className="flex items-center justify-between mb-5">

            <h1 className="text-2xl font-bold">
              Vehicles Management
            </h1>

            {user?.role === "admin" && (

              <button
                onClick={() => {
                  setEditingVehicle(null)
                  setIsModalOpen(true)
                }}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg"
              >
                Add Vehicle
              </button>

            )}

          </div>

          <input
            type="text"
            placeholder="Search vehicle..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-3 rounded-lg w-full mb-5"
          />

          <table className="w-full">

            <thead>
              <tr className="border-b text-left">
                <th className="pb-3">Plate</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Model</th>
                <th className="pb-3">Brand</th>
                <th className="pb-3">Year</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredVehicles.map((vehicle) => (

                <tr
                  key={vehicle.id}
                  className="border-b"
                >

                  <td className="py-4">
                    {vehicle.plate_number}
                  </td>

                  <td>
                    {vehicle.vehicle_type}
                  </td>

                  <td>
                    {vehicle.model}
                  </td>

                  <td>
                    {vehicle.brand}
                  </td>

                  <td>
                    {vehicle.year}
                  </td>

                  <td>

                    {user?.role === "admin" && (

                      <button
                        onClick={() => handleDelete(vehicle.id)}
                        className="bg-red-500 text-white px-4 py-1 rounded"
                      >
                        Delete
                      </button>

                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      <VehicleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingVehicle={editingVehicle}
        onSave={handleAddVehicle}
      />

    </div>
  )
}

export default Vehicles