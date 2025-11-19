export class GameAPI {
    constructor(apiKey, apiHost) {
        this.apiKey = apiKey;
        this.apiHost = apiHost;
    }

    async getGames(category = "mmorpg") {
        const response = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`, {
            method: 'GET',
            headers: {
                'x-rapidapi-key': this.apiKey,
                'x-rapidapi-host': this.apiHost
            }
        });
        return await response.json();
    }

    async getGameById(id) {
        const response = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`, {
            method: 'GET',
            headers: {
                'x-rapidapi-key': this.apiKey,
                'x-rapidapi-host': this.apiHost
            }
        });
        return await response.json();
    }
}
