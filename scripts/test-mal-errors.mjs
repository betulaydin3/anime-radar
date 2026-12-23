import assert from 'node:assert/strict'
import { getMalAnimeList } from '../server/services/malService.ts'

const params = new URLSearchParams({
    q: "Ponyo",
    limit: "1"
})

// Test missing Client ID
delete process.env.MAL_CLIENT_ID

await assert.rejects(
    () => getMalAnimeList("anime", params),
    /Missing MAL Client ID/
)

console.log("Missing Client ID test passed")

// Test failed HTTP request
process.env.MAL_CLIENT_ID = "test-client-id"

globalThis.fetch = async () => {
    return new Response(null, {
        status: 503
    })
}

await assert.rejects(
    () => getMalAnimeList("anime", params),
    /MAL request failed: 503/
)

console.log("Failed HTTP request test passed")


// Test invalid API response

globalThis.fetch = async () => {
    return new Response(
        JSON.stringify({
            data: "Invalid data"
        }),
        {
            status: 200
        }
    )
}
await assert.rejects(
    () => getMalAnimeList("anime", params),
    /Invalid MyAnimeList API response/
)
console.log("Invalid API response test passed")