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
        return match?.slice(name.length +1)
    }