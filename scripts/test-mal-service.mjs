import { getMalAnimeList } from '../server/services/malService.ts'

const params = new URLSearchParams({
    q: "Ponyo",
    limit: "1",
})

const result = await getMalAnimeList("anime", params)
console.log(result);