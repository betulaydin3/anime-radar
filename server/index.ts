import { createServer } from 'node:http'
import { handler } from './handler.ts'

// Port used by the local development server.
const PORT = 3000

// Create an HTTP server that uses our shared request handler.
const server = createServer(handler)

// Start the local server and listen for incoming requests.
server.listen(PORT, '127.0.0.1', () => {
    console.log(`Server running on http://localhost:${PORT}`)
})