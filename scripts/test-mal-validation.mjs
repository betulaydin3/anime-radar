import { isMalAnimeResponse } from '../server/validators/malValidator.ts'

console.log(isMalAnimeResponse({
    data: [
        { node: { id: 1, title: "Ponyo" } }
    ]
})) // true

console.log(isMalAnimeResponse({
    data: "Invalid data"
})) // false

console.log(isMalAnimeResponse({
    data: [
        { node: { id: "1", title: "Ponyo" } }
    ]
})) // false

console.log(isMalAnimeResponse({
    data: []
})) // true