let moviesData = [];
let nudityOnly = false;

async function loadMovies() {
  const response = await fetch('movies.json');
  moviesData = await response.json();
  renderMovies();
}

function renderMovies() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const results = document.getElementById('results');
  results.innerHTML = '';

  const filtered = moviesData.filter(movie =>
    movie.title.toLowerCase().includes(query)
  );

  filtered.forEach(movie => {
    const scenes = nudityOnly
      ? movie.scenes.filter(s => s.category === 'Nudity Advisory')
      : movie.scenes;

    const card = document.createElement('div');
    card.className = 'movie-card';

    card.innerHTML = `
      <h2>${movie.title} (${movie.year}) — ${movie.rating}</h2>
      ${scenes.length === 0 ? '<p>No matching scenes listed.</p>' : ''}
      ${scenes.map(scene => `
        <div class="scene-item">
          <strong>${scene.timestamp}</strong>
          <span class="badge ${scene.category === 'Nudity Advisory' ? 'nudity' : ''}">
            ${scene.category}
          </span>
          <span>${scene.description}</span>
        </div>
      `).join('')}
    `;
    results.appendChild(card);
  });
}

document.getElementById('searchInput').addEventListener('input', renderMovies);

document.getElementById('showAllBtn').addEventListener('click', (e) => {
  nudityOnly = false;
  e.target.classList.add('active');
  document.getElementById('nudityOnlyBtn').classList.remove('active');
  renderMovies();
});

document.getElementById('nudityOnlyBtn').addEventListener('click', (e) => {
  nudityOnly = true;
  e.target.classList.add('active');
  document.getElementById('showAllBtn').classList.remove('active');
  renderMovies();
});

loadMovies();