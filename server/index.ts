import { createServer } from 'node:http'
import { getPopularAnime, MalError } from './services/malService.ts'
import { searchAnime } from './services/malService.ts'
const PORT = 3000

const server = createServer(async (req, res) => {

    const url = new URL(req.url ?? "/", "http://localhost")
    
    console.log(req.method, url.pathname)

    res.setHeader('Content-Type', 'application/json')

    if (req.method === 'GET' && url.pathname === '/api/health') {
        res.statusCode = 200
        res.end(JSON.stringify({
            status: "ok"
        }))

    }
    else if (req.method === "GET" && url.pathname === '/api/anime/popular') {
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
    else if (req.method === "GET" && url.pathname === "/api/anime/search") {
        const query = url.searchParams.get("q");
        if (!query) {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: "Missing search query" }))
        } else {
            try {
                const searchedAnime = await searchAnime(query)
                res.statusCode = 200
                res.end(JSON.stringify(searchedAnime));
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
                        error: "Could not load anime"
                    }))
                }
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