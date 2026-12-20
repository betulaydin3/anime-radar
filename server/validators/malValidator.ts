import type { MalPicture, MalAnime, MalAnimeResponse } from '../types/mal.ts'

function isRecord(value: unknown): value is Record<string, unknown> {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    )
}

function isMalPicture(value: unknown): value is MalPicture {

    if (!isRecord(value)) {
        return false
    } return (
        typeof value.medium === "string" &&
        typeof value.large === "string"
    )
}

function isMalAnime(value: unknown): value is MalAnime {

    if (!isRecord(value)) {
        return false
    }

    if (
        typeof value.id !== "number" ||
        typeof value.title !== "string"
    ) {
        return false
    }

    if (
        value.main_picture !== undefined &&
        !isMalPicture(value.main_picture
        )) {
        return false
    }
    if (
        value.mean !== undefined &&
        typeof value.mean !== "number"
    ) {
        return false
    }

    if (
        value.rating !== undefined &&
        typeof value.rating !== "string"
    ) {
        return false
    }
    if (
        value.num_episodes !== undefined &&
        typeof value.num_episodes !== "number"
    ) {
        return false
    }
    return true
}

export function isMalAnimeResponse(
    value: unknown
): value is MalAnimeResponse {
    if (!isRecord(value)) {
        return false
    }
    if (!Array.isArray(value.data)) {
        return false
    }

    return value.data.every((item: unknown) => {
        if (!isRecord(item)) {
            return false
        }
        return isMalAnime(item.node)
    })
}