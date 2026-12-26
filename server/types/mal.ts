export interface MalPicture {
    medium: string
    large: string
}

export interface MalAnime {
    id: number;
    title: string;
    main_picture: MalPicture;
    mean?: number;
    num_episodes?: number;
    rating?: string;
    genres?: MalGenre[];
}

export interface MalAnimeListItem {
    node: MalAnime
}

export interface MalAnimeResponse {
    data: MalAnimeListItem[]
}

export interface MalGenre {
    id: number
    name: string
}