const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const dashboardRoutes = require("./routes/dashboardRoutes")
const customerRoutes = require("./routes/customerRoutes")
const authRoutes = require("./routes/authRoutes")

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/dashboard", dashboardRoutes)
app.use("/api/customers", customerRoutes)

app.get("/", (req, res) => {
  res.send("Vehicle Insurance API Running")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})