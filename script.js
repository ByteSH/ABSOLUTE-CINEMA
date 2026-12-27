const movies = [
    {
        title: "The King",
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
    }
    // Nayi movie add karne ke liye yahan naya { ... } block comma laga ke daalo
];

const movieGrid = document.getElementById('movieGrid');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('movieModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');

function renderMovies(list) {
    movieGrid.innerHTML = '';
    if (list.length === 0) {
        movieGrid.innerHTML = `<p style="color:#888; grid-column: 1/-1; text-align:center;">Koi movie nahi mili.</p>`;
        return;
    }

    list.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <div class="poster-wrapper">
                <img src="${movie.images[0]}" alt="${movie.title}" onerror="this.src='${movie.images[1]}'">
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
    modalBody.innerHTML = `
        <div class="modal-gallery">
            ${movie.images.map(img => `<img src="${img}" alt="${movie.title}">`).join('')}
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
    modal.classList.add('active');
}

closeModal.addEventListener('click', () => modal.classList.remove('active'));
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
});

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = movies.filter(m =>
        m.title.toLowerCase().includes(query) ||
        m.genres.some(g => g.toLowerCase().includes(query))
    );
    renderMovies(filtered);
});

renderMovies(movies);
