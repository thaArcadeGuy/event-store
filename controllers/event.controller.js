import { appendEvent } from "../services/storage.service.js";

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