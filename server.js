import dotenv from "dotenv"
import app from "./app.js"
import { rebuildIndex, openLogFile, closeLogFile } from "./services/storage.service.js"

dotenv.config()

const PORT = process.env.PORT || 3008

async function start() {
  console.log("Starting event store...")

  const recovered = await rebuildIndex()
  console.log(`Recovered ${recovered} event(s) from log.`)

  await openLogFile()

  app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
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