export interface Anime {
    id: number;
    title: string;
    image: string | null;
    score: number | null;
    episodes: number | null;
}

export interface WatchlistAnime extends Anime {
    episodesWatched: number;
}