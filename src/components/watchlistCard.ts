import type { WatchlistAnime } from "../types/anime";

export function createWatchlistCard(anime: WatchlistAnime): HTMLElement {
    const card = document.createElement("article")
    card.className = "watchlist-item"

    const cover = document.createElement("div")
    cover.className = "watchlist-cover"

    if (anime.image) {
        const image = document.createElement('img')
        image.src = anime.image
        image.alt = anime.title

        cover.appendChild(image)
    } else {
        cover.textContent = "No cover"
    }

    const info = document.createElement("div");
    info.className = "watchlist-info";

    const title = document.createElement("h3");
    title.textContent = anime.title;

    const episodeText = document.createElement("p");
    if (anime.episodes === null) {
        episodeText.textContent = `Episode ${anime.episodesWatched} / ${anime.episodes ?? "?"}`
    } else {
        episodeText.textContent = "Episode " + anime.episodesWatched + " / " + anime.episodes;
    }

    const progressBar = document.createElement("div");
    progressBar.className = "progress-bar";

    const progressFill = document.createElement("div");
    progressFill.className = "progress-fill"

    if (anime.episodes !== null && anime.episodes > 0) {
        const percentage = (anime.episodesWatched / anime.episodes) * 100;
        progressFill.style.width = percentage.toString() + "%";
    } else {
        progressFill.style.width = "0%"
    }
    progressBar.appendChild(progressFill)
    info.append(title, episodeText, progressBar);

    card.append(cover, info)

    return card;
}