import type { IncomingMessage, ServerResponse } from 'node:http'
import { createLogin, readCookie, getToken, createTokenCookies, renewToken, clearTokenCookies } from './services/malAuth.ts'
import {
    getPopularAnime,
    searchAnime,
    MalError
} from './services/malService.ts'

// This function handles incoming HTTP requests.
// It can be reused by both our local server and Vercel.

async function getAccesToken(req: IncomingMessage, res: ServerResponse) {
    const accesToken = readCookie(req.headers.cookie, "mal_access")
    if (accesToken) return accesToken

    const refreshToken = readCookie(req.headers.cookie, "mal_refresh")
    if (!refreshToken) return undefined
    try {
        const token = await renewToken(refreshToken)
        res.setHeader("Set-Cookie", createTokenCookies(token))
        return token.access_token
    } catch (error) {
        console.error(error)
        return undefined
    }
}

export async function handler(
    req: IncomingMessage,
    res: ServerResponse
): Promise<void> {

    // Convert the request URL into a URL object.
    // This allows us to access the pathname and query parameters separately.
    const url = new URL(req.url ?? "/", "http://localhost")

    console.log(req.method, url.pathname)

    // Tell the client that our responses contain JSON data.
    res.setHeader('Content-Type', 'application/json')

    // Health endpoint: check if the backend is available.
    if (req.method === 'GET' && url.pathname === '/api/health') {
        res.statusCode = 200

        res.end(JSON.stringify({
            status: "ok"
        }))
    }

    // Popular anime endpoint: retrieve popular anime from MyAnimeList.
    else if (
        req.method === 'GET' &&
        url.pathname === '/api/anime/popular'
    ) {
        try {
            const popularAnime = await getPopularAnime()

            res.statusCode = 200
            res.end(JSON.stringify(popularAnime))

        } catch (error) {
            console.error(error)

            // MyAnimeList may limit how many requests we can make.
            if (error instanceof MalError && error.status === 429) {
                res.statusCode = 429

                res.end(JSON.stringify({
                    error: "Too many requests"
                }))
            } else {
                // Return a generic error without exposing internal details.
                res.statusCode = 500

                res.end(JSON.stringify({
                    error: "Could not load popular anime"
                }))
            }
        }
    }

    // Search endpoint: retrieve anime matching the user's search query.
    else if (
        req.method === 'GET' &&
        url.pathname === '/api/anime/search'
    ) {

        // Example: /api/anime/search?q=naruto
        // The value of query will be "naruto".
        const query = url.searchParams.get("q")

        // Reject requests that do not contain a search query.
        if (!query) {
            res.statusCode = 400

            res.end(JSON.stringify({
                error: "Missing search query"
            }))
        } else {
            try {
                const searchedAnime = await searchAnime(query)

                res.statusCode = 200
                res.end(JSON.stringify(searchedAnime))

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
    else if (req.method === "GET" && url.pathname === "/api/auth/login") {
        try {
            const login = createLogin()
            const options = "HttpOnly; SameSite=Lax; Path=/api/auth; Max-Age=600"
            res.setHeader("Set-Cookie", [
                `mal_state=${login.state}; ${options}`,
                `mal_verifier=${login.verifier}; ${options}`
            ])
            res.statusCode = 302
            res.setHeader("Location", login.url)
            res.end()
        } catch (error) {
            console.error(error)
            res.statusCode = 500
            res.end(JSON.stringify({ error: "Could not start login" }))
        }
    }
    else if (req.method === "GET" && url.pathname === `/api/auth/callback`) {
        const code = url.searchParams.get("code")
        const state = url.searchParams.get("state")
        const savedState = readCookie(req.headers.cookie, "mal_state")
        const verifier = readCookie(req.headers.cookie, "mal_verifier")

        if (!code || !state || !verifier || state !== savedState) {
            res.statusCode = 400
            res.end(JSON.stringify({ error: "Invalid login" }))
        } else {
            try {
                const token = await getToken(code, verifier)
                res.setHeader("Set-Cookie", createTokenCookies(token))
                res.statusCode = 302
                res.setHeader("Location", "/")
                res.end()
            } catch (error) {
                console.error(error)
                res.statusCode = 502
                res.end(JSON.stringify({ error: "Could not connect to MAL" }))
            }
        }
    }
    else if (req.method === "GET" && url.pathname === "/api/auth/status") {
        const accesToken = await getAccesToken(req, res)
        res.end(JSON.stringify({ connected: Boolean(accesToken) }))
    }
    else if (req.method === "POST" && url.pathname === "/api/auth/logout") {
        res.setHeader("Set-Cookie", clearTokenCookies())
        res.end(JSON.stringify({ connected: false }))
    }

    // Return a 404 response if the requested endpoint does not exist.
    else {
        res.statusCode = 404

        res.end(JSON.stringify({
            error: "Not Found"
        }))
    }
}