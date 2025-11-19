export class Card {
    constructor(game) {
        this.game = game;
        this.element = null;
    }

    render() {
        const div = document.createElement('div');
        div.classList.add('col-12', 'col-sm-6', 'col-md-4', 'col-lg-3', 'col-xl-3', 'mb-4');
        div.innerHTML = `
    <div data-id="${this.game.id}" class="card h-100 bg-transparent shadow-sm" role="button">
        <div class="card-body d-flex flex-column">
            <figure class="position-relative mb-3">
                <img class="card-img-top" src="${this.game.thumbnail}" alt="${this.game.title}" />
            </figure>
            <div class="flex-grow-1 d-flex flex-column justify-content-between">
                <div class="mb-2">
                    <div class="hstack justify-content-between mb-1">
                        <h3 class="h6 small text-white">${this.game.title}</h3>
                        <span class="badge text-bg-primary p-2">Free</span>
                    </div>
                    <p class="card-text small text-white">
                        ${this.game.short_description.split(" ", 12).join(" ")}
                    </p>
                </div>
            </div>
        </div>
        <footer class="card-footer small d-flex justify-content-between">
            <span class="badge bg-secondary">${this.game.genre}</span>
            <span class="badge bg-secondary">${this.game.platform}</span>
        </footer>
    </div>
`;

        this.element = div;
        return div;
    }
}
