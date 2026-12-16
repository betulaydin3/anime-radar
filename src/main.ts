import './style.css'
import type { Anime } from './types/anime'
import { createAnimeCard } from './components/animeCard'

// Temporary mock data for testing the Anime interface
// Will be replaced with MyAnimeList API data later

const anime: Anime = {
    id: 0,
    title: "The Disastrous Life of Saiki K.",
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimage.tmdb.org%2Ft%2Fp%2Foriginal%2Ftpym31HVeQgenaubvCxkMF3kFHy.jpg&f=1&nofb=1&ipt=138722a47e0e14aec687dd233459f93b9dc0d4c370e50b419bc5dcf881115b9c&ipo=images",
    score: 8.41,
    episodes: 146
}

console.log(anime);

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
    const animeGrid = document.querySelector<HTMLDivElement>('.anime-grid')

    if (animeGrid) {
        const animeCard = createAnimeCard(anime);
        animeGrid.appendChild(animeCard)
    }
}