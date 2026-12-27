const movies = [
    {
        title: "The King",
        category: "movie",
        year: "2019",
        runtime: "2h 20m",
        genres: ["War", "Drama", "History"],
        ratings: [
            { source: "IMDb", score: "7.3/10" },
            { source: "Movie Insider", score: "3.4/5" },
            { source: "Letterboxd", score: "3.5/5" }
        ],
        images: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-NcBVvwg8ARQhJlFzsMX8mnLOB0WSxkGwIUCXzvwJRwUc1PbF6-gefZtUZeNsks2Z928I&s=10",
            "https://occ-0-2794-2218.1.nflxso.net/dnm/api/v6/a3hnUaZnndQ4IeGOdnyRTW4nDRA/AAAABTWmKkvZmbR563QW2JClaXqx6_MN_Ne6APWnbyoaoHxOu4d_pnPyzRxujAqI7oLm5CwDxL59wCCBMUFWPmsgKX6PWcQJr5nKIqIlGAOAuSmJq6aPwm31idsFMw.jpg?r=db3",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3MGIERbVRanhSwxzB6TjO-dMXg9pCAXy53545ZuociwGf5BItBTNhG8PJ&s=10"
        ],
        description: "A 140-minute historical war drama directed by David Michôd that follows wayward Prince Hal (Timothée Chalamet) as he reluctantly takes the throne as King Henry V and navigates court politics, betrayal, and war with France. Co-written by Michôd and Joel Edgerton, it adapts elements of William Shakespeare's Henriad rather than serving as a straight documentary."
    },
    {
        title: "The Shawshank Redemption",
        category: "movie",
        year: "1994",
        runtime: "2h 22m",
        genres: ["Crime", "Drama"],
        ratings: [
            { source: "IMDb", score: "9.3/10" },
            { source: "Rotten Tomatoes", score: "89%" },
            { source: "Prime Video", score: "9.3/10" }
        ],
        images: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf1DK32xKMQzqSl8wnY1BLVu_gdwsRYzVSNM6A03r6c-fEwrif8raKzkFRuerw1KHdDICvOw&s=10",
            "https://belcourt-production.s3.amazonaws.com/wp-content/uploads/2026/05/22064949/Shawshank-Redemption_The-web.jpg",
            "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80"
        ],
        description: "The Shawshank Redemption (1994) is a prison drama directed by Frank Darabont—adapted from Stephen King's novella 'Rita Hayworth and Shawshank Redemption'—about wrongly convicted banker Andy Dufresne and his decades-long friendship with fellow inmate Red. Running 2 hours and 22 minutes (rated R), it earned seven Oscar nominations and sits at #1 on IMDb's top-rated list (9.3/10)."
    },
    {
        title: "Moneyball",
        category: "movie",
        year: "2011",
        runtime: "2h 13m",
        genres: ["Sports", "Drama"],
        ratings: [
            { source: "IMDb", score: "7.6/10" },
            { source: "Prime Video", score: "7.6/10" },
            { source: "Rotten Tomatoes", score: "94%" }
        ],
        images: [
            "https://www.sonypictures.com/sites/default/files/styles/max_860x460/public/title-key-art/moneyball_onesheet_1400x2100_pg13_v2.jpg?itok=usgn-yWw",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5xjLg25ZlQKXm0W1m1Xezo4jvbQqudP_RLvbIDKFmei81OaXVJJhLIqKRj5hR4K8XcmH6VffNNseweTiLARtCmHOUfATNFeLTsG7hWw&s=10",
            "https://images.justwatch.com/backdrop/8662726/s640/moneyball.jpg"
        ],
        description: "Moneyball (2011) is a Bennett Miller–directed sports drama starring Brad Pitt as Oakland Athletics general manager Billy Beane, who uses data-driven sabermetrics to build a competitive baseball team on a shoestring budget. Adapted from Michael Lewis's book Moneyball: The Art of Winning an Unfair Game (with screenplays by Steven Zaillian and Aaron Sorkin), it runs 133 minutes (PG-13 / U/A 13+ in India), earned six Academy Award nominations, and grossed about $110.2 million–$113.7 million worldwide against a $50 million budget."
    },
    {
        title: "The Imitation Game",
        category: "movie",
        year: "2014",
        runtime: "1h 54m",
        genres: ["Thriller", "War", "Biography"],
        ratings: [
            { source: "IMDb", score: "8/10" },
            { source: "Prime Video", score: "8/10" },
            { source: "Letterboxd", score: "3.9/5" }
        ],
        images: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2U4mxZY4YdluCriYhHs1iXSvB2-hZkHATfNTAiTZ-IfHk6E6s9uPYlDfTOvkCOkATd_XLzw&s=10",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwmIodi-XWWm_8jGzhef26g2mRIpXOJcLS3UQLOiKh90oBPFBPJJgQ4XgnH_FK7DHLG9AwLIpDjR3IoWZEH5Ygji8RAY4ENPBwSmiYdcw&s=10",
            "https://static01.nyt.com/images/2014/11/28/arts/28IMITATIONGAME/28IMITATIONGAME-articleLarge.jpg?quality=75&auto=avif&disable=upscale"
        ],
        description: "The Imitation Game (2014) is a biographical drama directed by Morten Tyldum and written by Graham Moore, following mathematician Alan Turing as he leads a team at Bletchley Park to crack the German Enigma code during World War II. Inspired by Andrew Hodges's biography Alan Turing: The Enigma, it won the Academy Award for Best Adapted Screenplay and grossed about $233.6 million worldwide on a $14 million budget."
    },
    {
        title: "The Pursuit of Happyness",
        category: "movie",
        year: "2006",
        runtime: "1h 57m",
        genres: ["Drama", "Melodrama", "Biography"],
        ratings: [
            { source: "IMDb", score: "8/10" },
            { source: "Prime Video", score: "8/10" },
            { source: "Rotten Tomatoes", score: "67%" }
        ],
        images: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW5mDPXOgS6E_2LJECbHxPT1x6s9Dv__YWcdkPw4Qr7lJ3QK3D7TXko5fj_D9ng1ka1prv&s=10",
            "https://www.commonsensemedia.org/sites/default/files/styles/ratio_16_9_large/public/screenshots/csm-movie/the-pursuit-of-happyness-ss1_0.jpg",
            "https://media.timeout.com/images/31891/image.jpg"
        ],
        description: "The Pursuit of Happyness (2006) is a biographical drama directed by Gabriele Muccino starring Will Smith as Chris Gardner, a struggling salesman who ends up homeless with his young son while fighting for an unpaid stockbroker internship. Released on December 15, 2006, it runs 117 minutes and earned $307.1 million worldwide on a $55 million budget."
    },
    {
        title: "The Social Network",
        category: "movie",
        year: "2010",
        runtime: "2 hours",
        genres: ["Drama", "History"],
        ratings: [
            { source: "IMDb", score: "7.8/10" },
            { source: "Rotten Tomatoes", score: "96%" },
            { source: "Letterboxd", score: "3.9/5" }
        ],
        images: [
            "https://resizing.flixster.com/SmUywWzlQcOaUEdbnh6F88PrlxE=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzRmNjEyZjdmLWM1ZDktNDFjNS1hYWIyLWU1ZjhmOTU2ODk0ZS5qcGc=",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmMRrkz77zNkcNorHVA_qkfw8a0M3M9fXm9hJc6CWDY1SZ_c6BOE2JCk3FpkjQpgIec0d8&s=10",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFVUABGp47i9YR8Jw8GWsawNKrnkZ_JEdzkeudJWSnodjt3ZRlvMCPT7jfvCEoYPG7YXjGxaZu3WwuwT6F27ajDd_lY4BnHI1W7kc-qg&s"
        ],
        description: "The Social Network (2010) is a PG-13 biographical drama directed by David Fincher and written by Aaron Sorkin—loosely adapted from Ben Mezrich's The Accidental Billionaires—that tracks Mark Zuckerberg's creation of Facebook and the lawsuits that followed. Grossing $225 million on a $40 million budget, it won three Academy Awards (Best Adapted Screenplay, Best Original Score, and Best Film Editing) out of eight nominations."
    },
    {
        title: "The Penguin",
        category: "series",
        year: "2024",
        runtime: "1 season",
        genres: ["Crime", "Drama", "HBO"],
        ratings: [
            { source: "IMDb", score: "8.5/10" },
            { source: "The Movie Database", score: "8.4/10" }
        ],
        images: [
            "https://m.media-amazon.com/images/M/MV5BYmU3MzYzOWEtOTdkZi00YzA1LTliMzQtNDdiZDBjY2FiNmFlXkEyXkFqcGc@._V1_.jpg",
            "https://resizing.flixster.com/oPqU6yPXLj6tFA6olIYKXNmKhfo=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p26479536_b_v12_ah.jpg",
            "https://xstreamcp-assets-msp.streamready.in/assets/HOTSTAR_DTH/SERIES/690e0b9b735fbe0ac6524693/images/PORTRAIT/1776194949570-v"
        ],
        description: "The Penguin is an eight-episode 2024 HBO crime-drama miniseries set in Matt Reeves' The Batman universe, starring Colin Farrell as Oswald \"Oz\" Cobb. Picking up one week after the film's flooded Gotham City finale, it follows Oz's ruthless bid to seize control of the underworld in the power vacuum left by Carmine Falcone's death."
    },
    {
        title: "Super Pumped: The Battle For Uber",
        category: "series",
        year: "2022",
        runtime: "1 season",
        genres: ["Drama", "Showtime"],
        ratings: [
            { source: "IMDb", score: "7.3/10" },
            { source: "Prime Video", score: "7.3/10" },
            { source: "Rotten Tomatoes", score: "68%" }
        ],
        images: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ4vL-2M7CGg3ZM1i-st3ZRTwh5aXVZ0sWY_lcY1r68YXLrJ3yjTeO82IfhqbSZUDKq9Q&s=10",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzYYjc_4snp4LwLxvnrgC8XM8fTRxlJ8uR33ZYEa9VA6yf6oZcL-pHjrm_SkKTimzz6QwV34uAVO8DaaZwUHsxdor3ER14zLBf8MD0u28&s=10",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCPTb1tVgyZmgosGad-icRAO24PuJRaoBlUsNDjx6IPwVBop2Xs1KOp_zBbuSI9T6vDY6Xt58pPxoWgEaikVONJ9eQuOoY8RnOhd1TSD8&s=10",
            "https://m.media-amazon.com/images/M/MV5BOTg0YzZhMWEtMWY2Ny00ZTBlLWJjNzgtN2ZlNDhlMDY1NzQ1XkEyXkFqcGc@._V1_.jpg"
        ],
        description: "Super Pumped: The Battle For Uber is a 2022 Showtime drama limited series (7 episodes) adapted from Mike Isaac's book about Uber's chaotic rise and co-founder Travis Kalanick's eventual ouster. Created by Billions co-creators Brian Koppelman and David Levien, it leans into sharp Silicon Valley satire—complete with Quentin Tarantino narrating."
    },
    {
        title: "Experience",
        category: "music",
        year: "2013",
        runtime: "5m 14s",
        genres: ["Classical", "Piano", "Instrumental"],
        ratings: [
            { source: "Artist", score: "Ludovico Einaudi" }
        ],
        images: [
            "https://i1.sndcdn.com/artworks-mmJI7faTYlWX-0-t1080x1080.jpg"
        ],
        description: "Experience by Ludovico Einaudi (2013) is a mesmerizing neo-classical piano piece known for its emotional buildup and cinematic feel. It has been widely used in film, advertisements, and viral videos to evoke deep emotion and nostalgia."
    }
];

const movieGrid = document.getElementById('movieGrid');
const searchInput = document.getElementById('searchInput');
const filterTabs = document.getElementById('filterTabs');
const modal = document.getElementById('movieModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');

let currentIndex = 0;
let activeCategory = 'all';

function renderMovies(list) {
    movieGrid.innerHTML = '';
    if (list.length === 0) {
        movieGrid.innerHTML = `<p style="color:#888; grid-column: 1/-1; text-align:center;">Koi result nahi mila.</p>`;
        return;
    }

    list.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <div class="poster-wrapper">
                <span class="category-badge">${movie.category}</span>
                <img src="${movie.images[0]}" alt="${movie.title}" onerror="this.src='${movie.images[1] || movie.images[0]}'">
            </div>
            <div class="card-info">
                <h2>${movie.title}</h2>
                <div class="meta">${movie.year} • ${movie.runtime}</div>
                <div class="ratings">
                    ${movie.ratings.map(r => `
                        <div class="rating-badge">
                            <strong>${r.score}</strong>
                            <span>${r.source}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="genres">
                    ${movie.genres.map(g => `<span class="genre-tag">${g}</span>`).join('')}
                </div>
                <p class="synopsis">${movie.description}</p>
            </div>
        `;
        card.addEventListener('click', () => openModal(movie));
        movieGrid.appendChild(card);
    });
}

function openModal(movie) {
    currentIndex = 0;

    modalBody.innerHTML = `
        <div class="carousel">
            <img id="carouselImg" class="carousel-img" src="${movie.images[0]}" alt="${movie.title}">
            <div class="carousel-zone left" id="carouselPrev" title="Previous"></div>
            <div class="carousel-zone right" id="carouselNext" title="Next"></div>
        </div>
        <div class="carousel-thumbs" id="carouselThumbs">
            ${movie.images.map((img, i) => `
                <img src="${img}" data-index="${i}" class="${i === 0 ? 'active' : ''}" alt="${movie.title} thumb ${i+1}">
            `).join('')}
        </div>
        <h2>${movie.title} (${movie.year})</h2>
        <div class="meta">${movie.runtime} • ${movie.genres.join(' / ')}</div>
        <div class="ratings" style="margin-top:0.8rem;">
            ${movie.ratings.map(r => `
                <div class="rating-badge">
                    <strong>${r.score}</strong>
                    <span>${r.source}</span>
                </div>
            `).join('')}
        </div>
        <p>${movie.description}</p>
    `;

    const imgEl = document.getElementById('carouselImg');
    const thumbs = document.querySelectorAll('#carouselThumbs img');
    const prevZone = document.getElementById('carouselPrev');
    const nextZone = document.getElementById('carouselNext');

    function updateImage(index) {
        if (movie.images.length === 0) return;
        currentIndex = (index + movie.images.length) % movie.images.length;
        imgEl.style.opacity = 0;
        setTimeout(() => {
            imgEl.src = movie.images[currentIndex];
            imgEl.style.opacity = 1;
        }, 120);

        thumbs.forEach((t, i) => {
            t.classList.toggle('active', i === currentIndex);
        });
    }

    prevZone.addEventListener('click', (e) => {
        e.stopPropagation();
        updateImage(currentIndex - 1);
    });
    nextZone.addEventListener('click', (e) => {
        e.stopPropagation();
        updateImage(currentIndex + 1);
    });

    thumbs.forEach(t => {
        t.addEventListener('click', () => {
            updateImage(parseInt(t.dataset.index));
        });
    });

    document.onkeydown = (e) => {
        if (e.key === 'ArrowLeft') updateImage(currentIndex - 1);
        if (e.key === 'ArrowRight') updateImage(currentIndex + 1);
        if (e.key === 'Escape') closeModalClick();
    };

    modal.classList.add('active');
}

function closeModalClick() {
    modal.classList.remove('active');
    document.onkeydown = null;
}

closeModal.addEventListener('click', closeModalClick);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModalClick();
});

filterTabs.addEventListener('click', (e) => {
    if (!e.target.classList.contains('tab-btn')) return;
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    activeCategory = e.target.dataset.category;
    applyFilters();
});

searchInput.addEventListener('input', applyFilters);

function applyFilters() {
    const query = searchInput.value.toLowerCase();
    let filtered = movies;

    if (activeCategory !== 'all') {
        filtered = filtered.filter(m => m.category === activeCategory);
    }

    if (query) {
        filtered = filtered.filter(m =>
            m.title.toLowerCase().includes(query) ||
            m.genres.some(g => g.toLowerCase().includes(query))
        );
    }

    renderMovies(filtered);
}

renderMovies(movies);