import './style.css'

const app = document.querySelector<HTMLDivElement>('#app')

if (app) {
    app.innerHTML = `
        <h1>Anime Radar</h1>
        <p>Your personal anime companion.</p>
    `
}