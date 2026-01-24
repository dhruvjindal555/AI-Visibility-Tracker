import express from "express"
import cors from "cors"
import visibilityCheckerRoute from "./routes/visibilityCheckerRoute.js"

const app = express()
const PORT = 8888

// Middlewares
app.use(cors())
app.use(express.json())

// Health check
app.get("/", (req, res) => {
  res.json({ status: "Server is running" })
})

app.use("/api/track", visibilityCheckerRoute)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})