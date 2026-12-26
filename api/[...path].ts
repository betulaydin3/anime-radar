import { handler } from '../server/handler.ts'

// Vercel calls this function whenever an API request arrives.
// We reuse the same handler as our local Node.js server.
//
// We do not need createServer() or server.listen() here,
// because Vercel manages the HTTP server for us.

export default handler