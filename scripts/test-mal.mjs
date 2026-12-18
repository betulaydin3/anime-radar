
// Read configuration from the environment
const clientId = process.env.MAL_CLIENT_ID

if (!clientId) {
    throw new Error("Missing MAL_CLIENT_ID")
}

// Send a GET request for anime catalog information
const response = await fetch(
    "https://api.myanimelist.net/v2/anime?q=Ponyo&limit=1&nsfw=false",
    {
        method: "GET",
        headers: {
            "X-MAL-CLIENT-ID": clientId
        }
    }
)

console.log("HTTP status:", response.status)

if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
}

// Verify the JSON response
const result = await response.json()

console.log("Data received:", Array.isArray(result.data))
