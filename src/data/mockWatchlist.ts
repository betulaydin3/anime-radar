import type { WatchlistAnime } from "../types/anime";
import { mockAnime } from './mockAnime'

const saiki = mockAnime.find(anime => anime.id === 1)
const nana = mockAnime.find(anime => anime.id === 2)


export const mockWatchlist: WatchlistAnime[] = []

if (saiki) {
    mockWatchlist.push({
        ...saiki,
        episodesWatched: 120
    })
}
if (nana) {
    mockWatchlist.push({
        ...nana,
        episodesWatched: 43
    })
}