export class GameModal {
    constructor() {
        this.modalLoader = document.getElementById('modalLoader');
        this.modalContent = document.getElementById('modalContent');
        this.gameModal = new bootstrap.Modal(document.getElementById('gameModal'));
        this.modalTitle = document.getElementById('modalTitle');
        this.modalThumbnail = document.getElementById('modalThumbnail');
        this.modalDescription = document.getElementById('modalDescription');
        this.modalGenre = document.getElementById('modalGenre');
        this.modalPlatform = document.getElementById('modalPlatform');
        this.modalLink = document.getElementById('modalLink');
    }

    async show(game) {
        this.modalLoader.style.display = 'block';
        this.modalContent.classList.add('d-none');

        this.modalTitle.textContent = game.title;
        this.modalThumbnail.src = game.thumbnail;
        this.modalDescription.textContent = game.description;
        this.modalGenre.textContent = game.genre;
        this.modalPlatform.textContent = game.platform;
        this.modalLink.href = game.freetogame_profile_url;

        this.modalLoader.style.display = 'none';
        this.modalContent.classList.remove('d-none');
        this.gameModal.show();
    }
}
