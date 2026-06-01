import {open, stat} from "node:fs/promises"
import { v4 as uuidv4 } from "uuid"

const LOG_FILE = "events.log"

const index = new Map()

let fileHandle = null

let currentOffset = 0

export async function appendEvent(data) {
  const id = uuidv4()
  const createdAt = new Date().toISOString()

  const event = { ...data, id, createdAt }

  const line = JSON.stringify(event) + "\n"

  const byteLength = Buffer.byteLength(line, "utf8")


  const offset = currentOffset

  await fileHandle.write(line, null,  "utf8")

  currentOffset += byteLength

  index.set(id, { offset, length: byteLength })

  return event
}