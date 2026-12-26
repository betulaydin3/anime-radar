import { searchAnime } from '../server/services/malService.ts'

const result = await searchAnime("naruto")

console.log("Aantal:", result.length)
console.log(result.map((anime) => anime.title))