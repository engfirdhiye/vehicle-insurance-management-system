import { useEffect, useState } from "react"

import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import CustomerModal from "../components/CustomerModal"

import API from "../services/api"

function Customers() {

  const [customers, setCustomers] = useState([])

  const [search, setSearch] = useState("")

  const [isModalOpen, setIsModalOpen] = useState(false)

  const [editingCustomer, setEditingCustomer] = useState(null)

  // Logged in user
  const user = JSON.parse(localStorage.getItem("user"))

  useEffect(() => {

    fetchCustomers()

  }, [])

  const fetchCustomers = async () => {

    try {

      const res = await API.get("/customers")

      setCustomers(res.data)

    } catch (error) {

      console.log(error)
    }
  }

  const handleAddCustomer = async (formData) => {

    try {

      await API.post("/customers", formData)

      fetchCustomers()

      setIsModalOpen(false)

    } catch (error) {

      console.log(error)
    }
  }

  const handleEditCustomer = async (formData) => {

    try {

      await API.put(
        `/customers/${editingCustomer.id}`,
        formData
      )

      fetchCustomers()

      setEditingCustomer(null)

      setIsModalOpen(false)

    } catch (error) {

      console.log(error)
    }
  }

  const handleDelete = async (id) => {

    if (!window.confirm("Delete customer?")) return

    try {

      await API.delete(`/customers/${id}`)

      fetchCustomers()

    } catch (error) {

      console.log(error)
    }
  }

  const filteredCustomers = customers.filter((customer) =>
    customer.full_name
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
              Customers Management
            </h1>

            {/* Admin Only */}
            {user?.role === "admin" && (

              <button
                onClick={() => {
                  setEditingCustomer(null)
                  setIsModalOpen(true)
                }}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg"
              >
                Add Customer
              </button>

            )}

          </div>

          <input
            type="text"
            placeholder="Search customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-3 rounded-lg w-full mb-5"
          />

          <table className="w-full">

            <thead>
              <tr className="border-b text-left">
                <th className="pb-3">Name</th>
                <th className="pb-3">Email</th>
                <th className="pb-3">Role</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredCustomers.map((customer) => (

                <tr
                  key={customer.id}
                  className="border-b"
                >

                  <td className="py-4">
                    {customer.full_name}
                  </td>

                  <td>
                    {customer.email}
                  </td>

                  <td>
                    {customer.role}
                  </td>

                  <td className="space-x-3">

                    {/* Admin Only */}
                    {user?.role === "admin" && (

                      <>

                        <button
                          onClick={() => {
                            setEditingCustomer(customer)
                            setIsModalOpen(true)
                          }}
                          className="bg-yellow-400 px-4 py-1 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(customer.id)}
                          className="bg-red-500 text-white px-4 py-1 rounded"
                        >
                          Delete
                        </button>

                      </>

                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Admin Only Modal */}
      {user?.role === "admin" && (

        <CustomerModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          editingCustomer={editingCustomer}
          onSave={
            editingCustomer
              ? handleEditCustomer
              : handleAddCustomer
          }
        />

      )}

    </div>
  )
}

export default Customers