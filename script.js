const apiURL = 'https://pokeapi.co/api/v2/pokemon/?limit=150';
const container = document.getElementById('pokemonContainer');
const loading = document.getElementById('loading');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const input = document.getElementById('pokemonInput');

let allPokemons = [];
let originalPokemons = [];
let displayed = 0;
const perPage = 12;

// Fetch 
fetch(apiURL)
  .then(res => res.json())
  .then(data => {
    allPokemons = data.results;
    allPokemons.sort((a, b) => a.name.localeCompare(b.name));
    originalPokemons = [...allPokemons];
    loading.textContent = '';
    showPokemons();
  })
  .catch(err => {
    loading.textContent = 'Error al cargar Pokémon';
    console.error(err);
  });

// Mostrar Pokémon
function showPokemons() {
  const toShow = allPokemons.slice(displayed, displayed + perPage);

  toShow.forEach(p => {
    fetch(p.url)
      .then(res => res.json())
      .then(data => {
        const imgSrc = data.sprites.front_default || 'https://via.placeholder.com/120?text=No+Image';
        const card = document.createElement('div');
        card.className = 'pokemon-card';
        card.innerHTML = `
          <img src="${imgSrc}" alt="${data.name}">
          <h2>${data.name.toUpperCase()}</h2>
          <p>Tipo: ${data.types.map(t => t.type.name).join(', ')}</p>
        `;
        container.appendChild(card);
      });
  });

  displayed += perPage;
  loadMoreBtn.style.display = (displayed < allPokemons.length) ? 'inline-block' : 'none';
}

// Evento "Ver más"
loadMoreBtn.addEventListener('click', showPokemons);

// Filtrar Pokémon 
input.addEventListener('input', () => {
  const query = input.value.toLowerCase().trim();
  container.innerHTML = '';
  displayed = 0;

  if (!query) {
    allPokemons = [...originalPokemons]; // mostrar todos 
  } else {
    allPokemons = originalPokemons.filter(p => p.name.toLowerCase().startsWith(query));
  }

  if (allPokemons.length === 0) {
    loading.textContent = 'No se encontraron Pokémon';
    loadMoreBtn.style.display = 'none';
  } else {
    loading.textContent = '';
    showPokemons();
  }
});
