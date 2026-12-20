import { requestMal } from '../server/services/malService.ts'

const params = new URLSearchParams({
    q: "Ponyo",
    limit: "1",
    fields: "id, title, main_picture, mean, num_episodes, rating"
})

const result = await requestMal("anime", params)

console.log("Data received:", Array.isArray(result?.data))
console.log(JSON.stringify(result, null, 2))