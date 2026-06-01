import dotenv from "dotenv"
import app from "./app.js"
import { rebuildIndex, openLogFile, closeLogFile } from "./services/storage.service.js"

dotenv.config()

const PORT = process.env.PORT || 3008

async function start() {
  console.log("Starting event store...")

  const recovered = await rebuildIndex()
  console.log(`Recovered ${recovered} event(s) from log.`)

  console.log("About to open log file...")
  await openLogFile()
  console.log("Log file opened — about to start listening")

  const server = app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
  })
  
  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.error(`Port ${PORT} is already in use. Kill the existing process and try again.`)
      console.error(`Run: netstat -ano | findstr :${PORT}  then  taskkill /PID <pid> /F`)
      process.exit(1)
    } else {
      throw error
    }
  })

  process.on("SIGINT", async () => {
    console.log("\n Shutting down...")
    await closeLogFile()
  })

  process.on("SIGTERM", async () => {
    await closeLogFile()
    process.exit(0)
  })
}

start().catch((error) => {
  console.error("Fatal startup error:", error)
  process.exit(1)
})