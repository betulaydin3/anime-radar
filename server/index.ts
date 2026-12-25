import { createServer } from 'node:http'
import { getPopularAnime, MalError } from './services/malService.ts'

const PORT = 3000

const server = createServer(async (req, res) => {

    console.log(req.method, req.url)

    res.setHeader('Content-Type', 'application/json')

    if (req.method === 'GET' && req.url === '/api/health') {
        res.statusCode = 200
        res.end(JSON.stringify({
            status: "ok"
        }))

    }
    else if (req.method === "GET" && req.url === '/api/anime/popular') {
        try {
            const popularAnime = await getPopularAnime()
            res.statusCode = 200
            res.end(JSON.stringify(popularAnime));
        } catch (error) {
            console.error(error)
            if (error instanceof MalError && error.status === 429) {
                res.statusCode = 429
                res.end(JSON.stringify({
                    error: "Too many requests"
                }))
            } else {
                res.statusCode = 500
                res.end(JSON.stringify({
                    error: "Could not load popular anime"
                }))
            }

        }
    }
    else {
        res.statusCode = 404
        res.end(JSON.stringify({
            error: "Not Found"
        }))
    }
})
server.listen(PORT, '127.0.0.1', () => {
    console.log(`Server running on http://localhost:${PORT}`)
})