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

    async function loadPopularAnime(animeGrid: HTMLDivElement): Promise<void> {
        animeGrid.textContent = "Loading anime... "
        let errorMessage = "Could not load popular anime"
        try {
            const response = await fetch('/api/anime/popular')
            if (!response.ok) {
                if (response.status === 429){
                    errorMessage = "Too many requests"
                }
                throw new Error(`fetch popular anime's request failed: ${response.status}`)
            }
            const popularAnime: Anime[] = await response.json()
            animeGrid.textContent = ""
            if(popularAnime.length < 1){
                animeGrid.textContent = "No popular anime found"
            }
            popularAnime.forEach((anime) => {
                const animeCard = createAnimeCard(anime);
                animeGrid.appendChild(animeCard);
            })
        } catch (error) {
            console.error(error)
            animeGrid.textContent = errorMessage
            const button = document.createElement('button')
            button.className = 'try-btn'
            button.textContent = "Try Again"
            animeGrid.appendChild(button)
            button.addEventListener('click', () => {
                loadPopularAnime(animeGrid);
            })
        }
    }
    const animeGrid = document.querySelector<HTMLDivElement>('.anime-grid')
    if (animeGrid) {
        loadPopularAnime(animeGrid);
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