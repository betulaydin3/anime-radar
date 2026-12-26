import './style.css'
import { createAnimeCard } from './components/animeCard'
import { createWatchlistCard } from './components/watchlistCard'
import { mockWatchlist } from './data/mockWatchlist'
import type { Anime } from './types/anime'

const app = document.querySelector<HTMLDivElement>('#app')

if (app) {
    app.innerHTML = `
        <!-- HEADER -->
        <header class="widget-header">
        <h1> Anime Radar </h1>
        <button>Settings </button>
        </header>

        <main class="widget-content">

            <!-- SEARCH -->
            <div class="search-container">
            <input type="search" placeholder="Search anime..." aria-label="Search anime">
            <button type="button">Search</button>
            
            <select aria-label="Filter by genre">
            <option value="">All genres</option>
            </select>
            </div>

            <!-- TRENDING ANIME -->
            <section class="trending-section">
            <h2>Trending Anime</h2>
                <div class="anime-grid"></div>
            </section>

            <!-- WATCHLIST -->
            <section class="watchlist-section">
            <h2> My watchlist </h2>
                <div class="watchlist-container">
                    <!-- Watchlist items will be rendered here later -->
                </div>
            </section>

            <!-- UPCOMING ANIME -->
            <section class="upcoming-section">
                <h2>Upcoming Anime</h2>

                <div class="upcoming-container">
                    <!-- Upcoming anime will be rendered here later -->
                </div>
            </section>

            <!-- NEW EPISODES -->
            <section class="episodes-section">
                <h2> New Episodes </h2>

                <div class="episodes-container">
                    <!-- New episodes will be rendered here later -->
                </div>
            </section>

            <!-- AI RECOMMENDATIONS -->
            <section class="ai-section">
            <h2> Your AI Recommendations </h2>
            <p> Looking for something cozy and funny? Try Bocchi the Rock!</p>
            <button> Discover something new </button>
            </section>

        </main>

        <!-- BOTTOM NAVIGATION -->
        <nav class="bottom-nav">
        <button> Home </button>
        <button> Discover </button>
        <button> Watchlist </button>
        <button> AI </button>
        </nav>
    `

    let allAnime: Anime[] = []
    const genreSelect = document.querySelector<HTMLSelectElement>('.search-container select')

    function fillGenres(): void {
        if (!genreSelect) {
            return
        }
        const chosen = genreSelect.value
        const allGenres = allAnime.flatMap((anime) => anime.genres)
        const uniqueGenres = [...new Set(allGenres)].sort()

        genreSelect.length = 1
        uniqueGenres.forEach((genre) => {
            const option = document.createElement("option");
            option.value = genre;
            option.textContent = genre
            genreSelect.appendChild(option)
        })

        if (uniqueGenres.includes(chosen)) {
            genreSelect.value = chosen
        }
    }

    function renderAnime(animeGrid: HTMLDivElement): void {
        const genre = genreSelect?.value ?? ""
        const visibleAnime = allAnime.filter((anime) => {
            return genre === "" || anime.genres.includes(genre);
        })

        animeGrid.textContent = ""
        if (visibleAnime.length < 1) {
            animeGrid.textContent = "No anime found"
        }
        visibleAnime.forEach((anime) => {
            animeGrid.appendChild(createAnimeCard(anime))
        })
    }
    async function loadAnime(animeGrid: HTMLDivElement, url: string): Promise<void> {
        animeGrid.textContent = "Loading anime..."
        let errorMessage = "Could not load anime"
        try {
            const response = await fetch(url)
            if (!response.ok) {
                if (response.status === 429) {
                    errorMessage = "Too many requests"
                }
                throw new Error(`Anime request failed: ${response.status}`)
            }
            allAnime = await response.json()
            fillGenres()
            renderAnime(animeGrid)
        } catch (error) {
            console.error(error)
            animeGrid.textContent = errorMessage
            const button = document.createElement('button')
            button.className = 'try-btn'
            button.textContent = "Try Again"
            animeGrid.appendChild(button)
            button.addEventListener('click', () => {
                loadAnime(animeGrid, url)
            })
        }
    }

    const animeGrid = document.querySelector<HTMLDivElement>('.anime-grid')
    const searchInput = document.querySelector<HTMLInputElement>('.search-container input')
    const searchButton = document.querySelector<HTMLButtonElement>('.search-container button')

    if (animeGrid) {
        genreSelect?.addEventListener('change', () => renderAnime(animeGrid))
        loadAnime(animeGrid, '/api/anime/popular')

        if (searchInput && searchButton) {
            let timer: number | undefined

            const runSearch = () => {
                clearTimeout(timer)
                const query = searchInput.value.trim()
                if (!query) {
                    loadAnime(animeGrid, '/api/anime/popular')
                } else if (query.length < 3) {
                    animeGrid.textContent = "Type at least 3 letters"
                } else {
                    loadAnime(animeGrid, `/api/anime/search?q=${encodeURIComponent(query)}`)
                }
            }
            searchButton.addEventListener('click', runSearch)

            searchInput.addEventListener('input', () => {
                clearTimeout(timer)
                timer = window.setTimeout(runSearch, 500)
            })
        }
    }
    const watchlistContainer = document.querySelector<HTMLDivElement>(".watchlist-container")

    if (watchlistContainer) {
        if (mockWatchlist.length < 1) {
            watchlistContainer.textContent = "Your watchlist is empty"
        }
        mockWatchlist.forEach((anime) => {
            const watchlistCard = createWatchlistCard(anime);
            watchlistContainer.appendChild(watchlistCard)
        })
    }
}