import type { MalAnime } from '../types/mal.ts'
import type { Anime } from '../../src/types/anime.ts'

export function mapMalAnime(anime: MalAnime): Anime {

    return {
        id: anime.id,
        title: anime.title,
        image: anime.main_picture?.medium ?? null,
        score: anime.mean ?? null,
        episodes: anime.num_episodes ?? null,
        genres: anime.genres?.map((genres) => genres.name) ?? []
    }
}