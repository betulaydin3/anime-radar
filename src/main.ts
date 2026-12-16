import './style.css'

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
                <div class="anime-grid">
                <article class="anime-card"></article> 
                <article class="anime-card"></article> 
                <article class="anime-card"></article> 
                </div>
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
}