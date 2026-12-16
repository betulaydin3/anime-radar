
import type { Anime } from '../types/anime'

export function createAnimeCard(anime: Anime): HTMLElement {

    // 1. Create the main card element
    const card = document.createElement('article')
    card.className = 'anime-card'

    // 2. Create a container for the cover
    const cover = document.createElement('div')
    cover.className = 'anime-cover'

    // 3. Handle the anime image
    if (anime.image !== null) {
        const image = document.createElement('img') 
        image.src = anime.image
        image.alt = anime.title
        cover.appendChild(image)
    } else {
        cover.textContent = "No cover available"
    }

    // 4. Create the anime title
    const title = document.createElement('h3')
    title.className = 'anime-title'
    title.textContent = anime.title

    // 5. Create the anime score
    const score = document.createElement('p')
    score.className = 'anime-score'

    if (anime.score === null) {
        score.textContent = "Not rated";
    } else {
        score.textContent = "⭐️" + anime.score;
    }

    // 6. Assemble the card
    card.appendChild(cover)
    card.appendChild(title)
    card.appendChild(score)

    return card;
}
