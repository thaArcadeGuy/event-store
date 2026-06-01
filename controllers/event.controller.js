import { appendEvent, readEvent, getStats } from "../services/storage.service.js"

export async function createEvent(req, res) {
  try {
    const data = req.body

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return res.status(400).json({
        message: "Request body must be a JSON object"
      })
    }

    const event = await appendEvent(data)
    return res.status(201).json(event)
  } catch (error) {
    console.error("createEvent error:", error)
    return res.status(500).json({
      message: "Failed to write event"
    })
  }
}

export async function getEvent(req, res) {
  try {
    const { id } = req.params
    const event = await readEvent(id)

    if (!event) {
      return res.status(404).json({
        message: `Event ${id} not found`
      })
    }

    return res.status(200).json(event)
  } catch (error) {
    console.error("getEventError:", error)
    return res.status(500).json({
      message: "Failed to read event"
    })
  }
}

export async function getStatsHandler(req, res) {
  try {
    const stats = getStats()
    return res.status(200).json(stats)
  } catch (error) {
    console.error("geStats error:", error)
    return res.status(500).json({
      message: "Failed to get stats"
    })
  }
}