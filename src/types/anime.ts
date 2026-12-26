export interface Anime {
    id: number;
    title: string;
    image: string | null;
    score: number | null;
    episodes: number | null;
    genres: string[];
}

export interface WatchlistAnime extends Anime {
    episodesWatched: number;
}