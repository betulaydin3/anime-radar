import { getPopularAnime } from '../server/services/malService.ts'

const result = await getPopularAnime()

console.log("Aantal:", result.length)
console.log(result)