import { GameAPI } from './api.js';
import { GameUI } from './ui.js';

const apiKey = '054a7497eemsh68791de027f685cp10754djsn4a971455646d';
const apiHost = 'free-to-play-games-database.p.rapidapi.com';

class GameApp {
    constructor() {
        this.api = new GameAPI(apiKey, apiHost);
        this.ui = new GameUI();
        this.allGames = [];
    }

    async loadGames(category = "mmorpg") {
        try {
            this.ui.showLoader();
            const games = await this.api.getGames(category);
            this.allGames = games;
            this.ui.displayGames(games);
        } catch (err) {
            this.ui.container.innerHTML = "<p class='text-danger'>حدث خطأ أثناء تحميل الألعاب.</p>";
            console.error(err);
        } finally {
            this.ui.hideLoader();
        }
    }

    async showGameModal(gameId) {
        try {
            const game = await this.api.getGameById(gameId);
            await this.ui.modal.show(game);
        } catch (err) {
            console.error(err);
        }
    }

    init() {
        this.loadGames();
        this.ui.bindNavLinks(category => this.loadGames(category));
        this.ui.bindCardClick(gameId => this.showGameModal(gameId));
    }
}

const app = new GameApp();
app.init();
