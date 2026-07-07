import { useState, useEffect } from "react"

function CustomerModal({
  isOpen,
  onClose,
  onSave,
  editingCustomer,
}) {

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
  })

  useEffect(() => {

    if (editingCustomer) {

      setFormData({
        full_name: editingCustomer.full_name,
        email: editingCustomer.email,
        password: "",
      })

    } else {

      setFormData({
        full_name: "",
        email: "",
        password: "",
      })
    }

  }, [editingCustomer])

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

      <div className="bg-white p-6 rounded-2xl w-[400px]">

        <h2 className="text-2xl font-bold mb-5">
          {editingCustomer ? "Edit Customer" : "Add Customer"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="full_name"
            placeholder="Full Name"
            value={formData.full_name}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          {!editingCustomer && (
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          )}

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

export default CustomerModal