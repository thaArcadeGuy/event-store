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

app.use((req, res) => { 
  res.status(404).json({ 
    message: `Route ${req.method} ${req.path} not found` 
  }) 
}) 

app.use((error, req, res, next) => { 
  console.error("Unhandled error:", error) 
  res.status(500).json({ 
    message: "Internal server error" 
  }) 
})

export default app