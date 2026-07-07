function Navbar() {

  const user = JSON.parse(localStorage.getItem("user"))

  return (
    <div className="bg-white shadow-sm p-5 rounded-2xl flex items-center justify-between">

      <div>
        <h1 className="text-2xl font-bold">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-3">

        <div className="text-right">
          <h2 className="font-semibold">
            {user?.full_name}
          </h2>

          <p className="text-sm text-gray-500">
            {user?.role}
          </p>
        </div>

        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          {user?.full_name?.charAt(0)}
        </div>

      </div>

    </div>
  )
}

export default Navbar