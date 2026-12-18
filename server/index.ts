import { createServer } from 'node:http'

const PORT = 3000

const server = createServer((req, res) => {

    console.log(req.method, req.url)

    res.setHeader('Content-Type', 'application/json')

    if (req.method === 'GET' && req.url === '/api/health') {
        res.statusCode = 200
        res.end(JSON.stringify({
            status: "ok"
        }))

    } else {
        res.statusCode = 404
        res.end(JSON.stringify({
            error: "Not Found"
        }))
    }

})

server.listen(PORT, '127.0.0.1', () => {
    console.log(`Server running on http://localhost:${PORT}`)
})