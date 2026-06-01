import express from "express"
import { createEvent, getEvent } from "../controllers/event.controller.js"

const router = express.Router()

router.post("/events", createEvent)

router.get("/events/:id", getEvent)

export default router