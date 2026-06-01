import {open, stat} from "node:fs/promises"
import { createReadStream } from "node:fs"
import { createInterface } from "node:readline"
import { v4 as uuidv4 } from "uuid"

const LOG_FILE = "events.log"
const index = new Map()
let fileHandle = null
let currentOffset = 0

export async function rebuildIndex() {
  let fileStat
  try {
    fileStat = await stat(LOG_FILE)
  } catch {
    console.log("No events.log found. Starting fresh.")
    return 0
  }

  return new Promise((resolve, reject) => {
    let offset = 0
    let count = 0

    const stream = createReadStream(LOG_FILE, { encoding: "utf8" })
    const rl = createInterface({ input: stream, crlfDelay: Infinity  })

    rl.on("line", (line) => {
      if (!line.trim()) return

      try {
        const event = JSON.parse(line)

        const byteLength = Buffer.byteLength(line, "utf8") + 1

        index.set(event.id, { offset, length: byteLength })

        offset += byteLength
        count++
      } catch (error) {
        console.warn(`Skipping corrupted line at offset ${offset}:`, error.message)
        offset += Buffer.byteLength(line, "utf8") + 1
      }
    })

    rl.on("close", () => {
      currentOffset = offset
      resolve(count)
    })

    rl.on("error", reject)
    stream.on("error", reject)
  })
}

export async function openLogFile() {
  fileHandle = await open(LOG_FILE, "a")

  const fileStat = await fileHandle.stat()
  if (fileStat.size !== currentOffset) {
    console.warn(`Offset mismatch after rebuild: tracked=${currentOffset}, actual=${fileStat.size}. Correcting.`)
    currentOffset = fileStat.size
  }
  console.log(`Log file opened successfully. Current size: ${currentOffset} bytes.`)
}

export async function appendEvent(data) {
  const id = uuidv4()
  const createdAt = new Date().toISOString()
  const event = { ...data, id, createdAt }
  const line = JSON.stringify(event) + "\n"
  const byteLength = Buffer.byteLength(line, "utf8")
  const offset = currentOffset

  if (!fileHandle) {
    throw new Error("File handle not initialized. Did openLogFile run?")
  }

  await fileHandle.write(Buffer.from(line, "utf8"))

  currentOffset += byteLength

  index.set(id, { offset, length: byteLength })

  return event
}

export async function readEvent(id) {
  const entry = index.get(id)
  if (!entry) {
    return null
  }

  const readHandle = await open(LOG_FILE, "r")

  try {
    const buffer = Buffer.alloc(entry.length)

    await readHandle.read(buffer, 0, entry.length, entry.offset)
    const line = buffer.toString("utf8").trim()
    return JSON.parse(line)
  } finally {
    await readHandle.close()
  }
}

export function getStats() {
  return {
    total: index.size,
    bytes: currentOffset,
  }
}

export async function closeLogFile() {
  if (fileHandle) {
    await fileHandle.close()
    fileHandle = null
    console.log("Log file closed.")
  }
}