import { Card } from './card.js';
import { GameModal } from './modal.js';

export class GameUI {
    constructor() {
        this.container = document.getElementById("games-container");
        this.links = document.querySelectorAll('.nav-link');
        this.loader = document.getElementById('loader');
        this.modal = new GameModal();
    }

    showLoader() {
        this.loader.style.display = 'block';
    }

    hideLoader() {
        this.loader.style.display = 'none';
    }

    displayGames(games) {
        this.container.innerHTML = "";
        games.forEach(game => {
            const card = new Card(game);
            this.container.appendChild(card.render());
        });
    }

    bindCardClick(callback) {
        this.container.addEventListener('click', async (e) => {
            const cardEl = e.target.closest('.card');
            if (!cardEl) return;
            const gameId = cardEl.dataset.id;
            await callback(gameId);
        });
    }

    bindNavLinks(callback) {
        this.links.forEach(link => {
            link.addEventListener('click', () => {
                const category = link.dataset.category;
                this.links.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                callback(category);
            });
        });
    }
}
