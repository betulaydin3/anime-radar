import { randomBytes } from "node:crypto";
export function createLogin() {
    const clientId = process.env.MAL_CLIENT_ID
    const redirectUri = process.env.MAL_REDIRECT_URI

    if (!clientId || !redirectUri) {
        throw new Error("Missing MAL login settings")
    }

    const state = randomBytes(16).toString("base64url")
    const verifier = randomBytes(32).toString("base64url")

    const url = new URL("https://myanimelist.net/v1/oauth2/authorize")
    url.searchParams.set("response_type", "code")
    url.searchParams.set("client_id", clientId)
    url.searchParams.set("redirect_uri", redirectUri)
    url.searchParams.set("state", state)
    url.searchParams.set("code_challenge", verifier)

    return { url: url.toString(), state, verifier }
}

export function readCookie(header: string | undefined, name: string) {
    const cookies = (header ?? "").split("; ")
    const match = cookies.find((cookie) => cookie.startsWith(`${name}=`))
    return match?.slice(name.length + 1)
}

type MalToken = {
    access_token: string
    refresh_token: string
    expires_in: number
}

export function createTokenCookies(token: MalToken) {
    const secure = process.env.VERCEL ? "; Secure" : ""
    const options = `HttpOnly; Samesite=Lax; Path=/api${secure}`
    const month = 60 * 60 * 24 * 30

    return [
        `mal_access=${token.access_token}; ${options}; Max-Age=${token.expires_in}`,
        `mal_refresh=${token.refresh_token}; ${options}; Max-Age=${month}`,
        "mal_state=; Path=/api/auth; Max-Age=0",
        "mal_verifier=; Path=/api/auth; Max-age=0"
    ]
}

export function clearTokenCookies() {
    return [
        `mal_access=; Path=/api; Max-Age=0`,
        `mal_refresh=; Path=/api; Max-Age=0`
    ]
}

export async function getToken(code: string, verifier: string) {
    const clientId = process.env.MAL_CLIENT_ID
    const redirectUri = process.env.MAL_REDIRECT_URI
    const clientSecret = process.env.MAL_CLIENT_SECRET

    if (!clientId || !redirectUri) {
        throw new Error("Missing MAL login settings")
    }

    const body = new URLSearchParams()
    body.set("grant_type", "authorization_code")
    body.set("client_id", clientId)
    body.set("redirect_uri", redirectUri)
    body.set("code", code)
    body.set("code_verifier", verifier)

    if (clientSecret) {
        body.set("client_secret", clientSecret)
    }
    const response = await fetch("https://myanimelist.net/v1/oauth2/token",
        {
            method: "POST",
            body
        })

        if (!response.ok) {
            throw new Error(`MAL token request failed: ${response.status}`)
        }
        return (await response.json()) as MalToken
}

export async function renewToken(refreshToken: string) {
    const clientId = process.env.MAL_CLIENT_ID
    const clientSecret = process.env.MAL_CLIENT_SECRET

    if (!clientId) {
        throw new Error("Missing MAL login settings")
    }
    const body = new URLSearchParams()
    body.set("client_id", clientId)
    body.set("grant_type", "refresh_token")
    body.set("refresh_token", refreshToken)

    if (clientSecret) {
        body.set("client_secret", clientSecret)
    }

    const response = await fetch("https://myanimelist.net/v1/oauth2/token",
        {
            method: "POST",
            body
        })

        if (!response.ok) {
            throw new Error(`MAL token request failed: ${response.status}`)
        }
        return (await response.json()) as MalToken
}