const container = document.getElementById("games-container");
const links = document.querySelectorAll('.nav-link');
const loader = document.getElementById('loader');
const modalLoader = document.getElementById('modalLoader');
const modalContent = document.getElementById('modalContent');
const gameModal = new bootstrap.Modal(document.getElementById('gameModal'));
const modalTitle = document.getElementById('modalTitle');
const modalThumbnail = document.getElementById('modalThumbnail');
const modalDescription = document.getElementById('modalDescription');
const modalGenre = document.getElementById('modalGenre');
const modalPlatform = document.getElementById('modalPlatform');
const modalLink = document.getElementById('modalLink');
let allGames = [];

async function getGames(category = "mmorpg") {
    loader.style.display = 'block';
    container.innerHTML = "";

    try {
        const response = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`, {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '054a7497eemsh68791de027f685cp10754djsn4a971455646d',
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        });
        const data = await response.json();
        allGames = data;
        displayGames(data);
    } catch (err) {
        container.innerHTML = "<p class='text-danger'>حدث خطأ أثناء تحميل الألعاب.</p>";
        console.error(err);
    } finally {
        loader.style.display = 'none';
    }
}

function displayGames(data) {
    container.innerHTML = "";
    data.forEach(game => {
        const card = `
            <div class="col-md-2 col-lg-3 col-xl-3 g-4">
                <div data-id="${game.id}" class="card h-100 bg-transparent" role="button">
                    <div class="card-body">
                        <figure class="position-relative">
                            <img class="card-img-top object-fit-cover h-100" src="${game.thumbnail}" />
                        </figure>
                        <div>
                            <div class="hstack justify-content-between">
                                <h3 class="h6 small text-white">${game.title}</h3>
                                <span class="badge text-bg-primary p-2">Free</span>
                            </div>
                            <p class="card-text small text-center text-white">
                                ${game.short_description.split(" ", 12).join(" ")}
                            </p>
                        </div>
                    </div>
                    <footer class="card-footer small hstack justify-content-between">
                        <span class="badge badge-color">${game.genre}</span>
                        <span class="badge badge-color">${game.platform}</span>
                    </footer>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

links.forEach(link => {
    link.addEventListener('click', () => {
        const category = link.dataset.category;
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        getGames(category);
    });
});

getGames("mmorpg");

container.addEventListener('click', async (e) => {
    const card = e.target.closest('.card');
    if (!card) return;

    modalLoader.style.display = 'block';
    modalContent.classList.add('d-none');

    const gameId = card.dataset.id;
    const options = {
        method: "GET",
        headers: {
            'x-rapidapi-key': '054a7497eemsh68791de027f685cp10754djsn4a971455646d',
            'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
        },
    };

    try {
        const response = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${gameId}`, options);
        const game = await response.json();
        modalTitle.textContent = game.title;
        modalThumbnail.src = game.thumbnail;
        modalDescription.textContent = game.description;
        modalGenre.textContent = game.genre;
        modalPlatform.textContent = game.platform;
        modalLink.href = game.freetogame_profile_url;
        modalLoader.style.display = 'none';
        modalContent.classList.remove('d-none');
        gameModal.show();
    } catch (err) {
        console.error(err);
        modalLoader.style.display = 'none';
    }
});
