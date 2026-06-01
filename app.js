import express from "express"
import eventRoutes from "./routes/event.route.js"

const app = express()
app.use(express.json())

app.use("/", eventRoutes)

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString()
  })
})

export default app