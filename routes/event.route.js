import express from "express"
import { createEvent, getEvent, getStatsHandler } from "../controllers/event.controller.js"

const router = express.Router()

router.post("/events", createEvent)

router.get("/events/:id", getEvent)

router.get("/stats", getStatsHandler)

export default router