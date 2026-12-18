import { requestMal } from '../server/services/malService.ts'

const params = new URLSearchParams({
    q: "Ponyo",
    limit: "1"
})

const result = await requestMal("anime", params)

console.log("Data received:", Array.isArray(result?.data))