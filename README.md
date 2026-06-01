# Append-Only Event Store
## Project Overview

This project is a simple event store built with Node.js and Express.
Instead of using a traditional database like MongoDB or PostgreSQL, events are stored in an append-only log file called `events.log`.

Each event is written as a single JSON object on its own line. An in-memory index is used to quickly find events without scanning the entire file.

The application can recover all previously stored events after a restart by rebuilding the index from the log file.

## Setup & Installation

```bash
# Clone repository
git clone <repo-url>
cd event-store

# Install dependencies
npm install

# Start the server
npm run dev
```
## API Endpoints
#### Health Check
`curl http://localhost:3000/health`

#### Create an Event
```curl -X POST http://localhost:3000/events \
-H "Content-Type: application/json" \
-d "{\"name\":\"Gilbert\",\"role\":\"Backend Developer\"}"
```
#### Get an Event by ID
Replace <event-id> with a real event ID.

`curl http://localhost:3000/events/<event-id>`

#### Get Statistics
`curl http://localhost:3000/stats`

## Architecture Diagram
![Architecture Diagram](event-store.drawio.png)

## Why Append-Only Storage?

With append-only storage, new data is always added to the end of the file. The application never edits or deletes existing records. This is safer because if the application crashes while writing, previously stored data remains untouched.

## Why Use an Index?

Without an index, the application would have to search through the entire log file every time someone requests an event and if there are many events, it means it would long to find the particular event that it needs. 

With an index it means the application can quickly locate an event by its ID without having to scan through all the event log. This makes reads much faster because the application jumps directly to the correct position and read only the required data.

## Recovery Screenshot After Restart

![Recovery Screenshot](event-store-recovery-log.png)

## What I Struggled With

One major issue that I struggled with was debugging file handling errors. I encountered problems where the file handle was not available when trying to write events. 

The other challenge was that most of the concepts I needed to solve this task were mostly new so I had to do some reading and going forth and back with the LLMs in order to understand some things.

## What I Learned

Through this project I learned:

- How append-only storage works.
- How databases use logs for durability.
- How in-memory indexes improve read performance.
- How to work with Node.js file system APIs.
- How startup recovery works in data systems.
- Better debugging techniques when working with files and asynchronous code.
- And finally I got to use ES6 javascript after using commonJS for a while.


## Resources

- [Node.js `fs` documentation](https://nodejs.org/api/fs.html)
- [PostgreSQL Write-Ahead Logging](https://www.postgresql.org/docs/current/wal.html)
- [Redis Persistence](https://redis.io/docs/management/persistence/)
- [Designing Data-Intensive Applications](https://0-lucas.github.io/digital-garden/99.-Books/Martin-Kleppmann---Designing-Data-Intensive-Applications_-O%E2%80%99Reilly-Media-(2017).pdf)
- [DeepSeek](https://www.deepseek.com/en/)
- [Claude AI](https://claude.ai/)

## Why This Project Made Me a Better Backend Developer

Coming from a non CS background, most times one finds themselves not putting emphasis on how some of the systems one uses actually work. All you care about is a tool serving you how you expect it to do. But with this project it has taught me something about how these systems are built, what they do, and how a database like Postgres and a service like Redis actually work behind the scene.
