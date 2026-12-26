import type { Anime } from '../../src/types/anime.ts'
import { isMalAnimeResponse } from '../validators/malValidator.ts'
import { mapMalAnime } from '../mappers/malMapper.ts'

export class MalError extends Error {
    status: number

    constructor(message: string, status: number) {
        super(message)
        this.status = status
    }
}

const MAL_BASE_URL = "https://api.myanimelist.net/v2/"

export async function requestMal(
    endpoint: "anime" | "anime/ranking",
    params: URLSearchParams
): Promise<unknown> {
    const clientId = process.env.MAL_CLIENT_ID

    if (!clientId) {
        throw new Error("Missing MAL Client ID")
    }

    const url = new URL(endpoint, MAL_BASE_URL)
    url.search = params.toString()

    url.searchParams.set("nsfw", "false")

    const response = await fetch(url, {
        method: "GET",
        headers: {
            "X-MAL-CLIENT-ID": clientId
        }
    })

    if (!response.ok) {
        throw new MalError(`MAL request failed: ${response.status}`, response.status)
    }
    return await response.json()
}

export async function getMalAnimeList(
    endpoint: "anime" | "anime/ranking",
    params: URLSearchParams
): Promise<Anime[]> {

    const requestParams = new URLSearchParams(params)

    requestParams.set(
        "fields",
        "id,title,main_picture,mean,num_episodes,rating,genres"
    )

    const result = await requestMal(endpoint, requestParams)

    if (!isMalAnimeResponse(result)) {
        throw new Error("Invalid MyAnimeList API response")
    }

    const allowedRatings = ["g", "pg", "pg_13"]

    const suitableItems = result.data.filter((item) => {
        return item.node.rating !== undefined && allowedRatings.includes(item.node.rating);
    })
    const animeList = suitableItems.map((item) => {
        return mapMalAnime(item.node)
    })
    return animeList
}

export async function getPopularAnime(): Promise<Anime[]> {
    const params = new URLSearchParams({
        ranking_type: "bypopularity",
        limit: "20"
    })

    const result = await getMalAnimeList("anime/ranking", params);
    return result;
}

export async function searchAnime(query: string): Promise<Anime[]> {
    const params = new URLSearchParams({
        q: query,
        limit: "20"
    })
    const result = await getMalAnimeList("anime", params);
    return result;
}