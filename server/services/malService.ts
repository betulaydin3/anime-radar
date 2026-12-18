const MAL_BASE_URL = "https://api.myanimelist.net/v2/"

export async function requestMal(
    endpoint: "anime" | "anime/ranking",
    params: URLSearchParams
): Promise<unknown> {
    const clientId = process.env.MAL_CLIENT_ID

    if (!clientId) {
        throw new Error("Missing MAL Client ID")
    }

    const url = new URL(endpoint, MAL_BASE_URL)
    url.search = params.toString()

    url.searchParams.set("nsfw", "false")

    const response = await fetch(url, {
        method: "GET",
        headers: {
            "X-MAL-CLIENT-ID": clientId
        }
    })

    if (!response.ok) {
        throw new Error(`MAL request failed: ${response.status}`)
    }
    return await response.json()
}