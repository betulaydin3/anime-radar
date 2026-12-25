# Anime Radar

Anime Radar is a personal anime discovery and tracking application
built with TypeScript, Node.js and the MyAnimeList API.

The goal is to create a compact, personalized dashboard where users
can discover anime, manage their watchlist and stay informed about
upcoming releases.

This project is also a personal learning journey focused on TypeScript,
backend development, API integration, testing and software architecture.

## Features

### Implemented

- Dark-themed anime dashboard
- Reusable anime and watchlist components
- MyAnimeList API integration
- Live popular anime discovery
- REST API endpoints
- Frontend and backend communication through a Vite proxy
- Runtime validation and data mapping
- Backend API error handling
- API test scripts
- Mock watchlist with episode progress

### Planned

- Anime search and filters
- Frontend loading and error states
- Personal watchlist synchronization
- Upcoming anime releases
- New episode tracking
- Personalized recommendations
- AI-powered recommendations
- Notifications
- Desktop widget integration

## Tech Stack

| Technology | Purpose |
| --- | --- |
| TypeScript | Type-safe application development |
| JavaScript | Application logic and testing |
| Vite | Frontend development and build tool |
| Node.js | Backend development |
| HTML & CSS | User interface and styling |
| MyAnimeList API | External anime data |
| Git & GitHub | Version control and project management |

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 24+
- npm
- Git

You will also need an authorized MyAnimeList API Client ID.

### 1. Clone the Repository

```bash
git clone https://github.com/betulaydin3/anime-radar.git
cd anime-radar
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

For a fresh installation, copy the example environment file:

```bash
cp .env.example .env
```

Add your MyAnimeList Client ID to the `.env` file:

```env
MAL_CLIENT_ID=your_client_id_here
```

The Client ID is used exclusively on the backend.

Never commit your `.env` file or API credentials.

### 4. Start the Backend

Open a terminal in the project root and run:

```bash
node --watch --env-file=.env server/index.ts
```

The backend will be available at:

http://localhost:3000

You can verify that the backend is running by visiting:

http://localhost:3000/api/health

### 5. Start the Frontend

Open a second terminal in the project root and run:

```bash
npm run dev
```

The frontend will be available by default at:

http://localhost:5173

Both the frontend and backend must be running during development.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Check backend availability |
| GET | `/api/anime/popular` | Retrieve popular anime |

The frontend communicates with the backend through a Vite proxy.

All requests starting with `/api` are forwarded to the local
Node.js backend running on port 3000.

## Architecture

Anime Radar follows a modular architecture based on separation
of concerns.

The application separates frontend presentation, backend request
handling, external API communication, data validation and data mapping.

```mermaid
flowchart TD
    F[Frontend - TypeScript & Vite]
    P[Vite Proxy]
    B[Node.js Backend]
    S[MyAnimeList Service]
    M[MyAnimeList API]
    V[Runtime Validation]
    A[Data Mapping]

    F <-->|HTTP / JSON| P
    P <-->|HTTP / JSON| B
    B --> S
    S <-->|API Request / Response| M
    S --> V
    V --> A
    A -->|Anime Data| B
```

### Responsibilities

| Layer | Responsibility |
| --- | --- |
| Frontend | Display anime data and handle user interactions |
| Backend | Handle HTTP requests and responses |
| Services | Communicate with the MyAnimeList API |
| Validators | Validate external data at runtime |
| Mappers | Transform external data into application types |
| Components | Render reusable UI elements |

## Project Structure

```text
anime-radar/
├── src/
│   ├── components/
│   │   ├── animeCard.ts
│   │   └── watchlistCard.ts
│   ├── data/
│   │   ├── mockAnime.ts
│   │   └── mockWatchlist.ts
│   ├── types/
│   │   └── anime.ts
│   ├── main.ts
│   └── style.css
│
├── server/
│   ├── services/
│   │   └── malService.ts
│   ├── validators/
│   │   └── malValidator.ts
│   ├── mappers/
│   │   └── malMapper.ts
│   ├── types/
│   │   └── mal.ts
│   ├── index.ts
│   └── tsconfig.json
│
├── scripts/
│   ├── test-mal.mjs
│   ├── test-mal-service.mjs
│   ├── test-mal-validation.mjs
│   ├── test-mal-errors.mjs
│   └── test-popular.mjs
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Testing

### Test API Connectivity

```bash
node --env-file=.env scripts/test-mal.mjs
```

### Test the MyAnimeList API Service

```bash
node --env-file=.env scripts/test-mal-service.mjs
```

### Test Runtime Validation

```bash
node scripts/test-mal-validation.mjs
```

### Test API Error Handling

```bash
node scripts/test-mal-errors.mjs
```

### Test Popular Anime

```bash
node --env-file=.env scripts/test-popular.mjs
```

### Backend Type Checking

```bash
npx tsc -p server/tsconfig.json
```

### Frontend Production Build

```bash
npm run build
```

## Learning Objectives

This project is designed to develop practical software
engineering skills, including:

- JavaScript and TypeScript
- Type safety and interfaces
- Asynchronous programming
- Promises and async/await
- HTTP requests and responses
- REST API development
- External API integration
- Environment variable management
- Runtime validation
- Type guards and type narrowing
- Data mapping and transformation
- Error handling
- Assertions and mocking
- Reusable components
- Separation of concerns
- Git and GitHub workflows

## Development Roadmap

### Sprint 1 — The Foundation

- [x] Initialize the project
- [x] Clean project structure
- [x] Create the base widget layout
- [x] Define application types
- [x] Create reusable components
- [x] Render mock anime data

### Sprint 2 — Anime Discovery

- [x] Set up MyAnimeList API access
- [x] Create a reusable API service
- [x] Fetch and display popular anime
- [ ] Implement anime search and filters
- [ ] Handle frontend loading and API errors

### Future Development

- Watchlist integration
- Upcoming anime and episode tracking
- Personalized recommendations
- AI integration
- Desktop widget support

More information about development progress can be found
in the GitHub Issues and Milestones.

## Project Status

Anime Radar is currently in active development as a personal
software engineering project.

## Author

**Betül Aydin**

HBO-ICT Software Engineering student.

GitHub: [betulaydin3](https://github.com/betulaydin3)

## Acknowledgements

Anime data is provided by the
[MyAnimeList API](https://myanimelist.net/apiconfig/references/api/v2).

Anime Radar is an independent project and is not affiliated
with MyAnimeList.