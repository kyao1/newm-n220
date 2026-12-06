
let movies = [];
let selectedMovie = null;

const movieGrid = document.getElementById("movieGrid");
const spotlightGrid = document.getElementById("spotlightGrid");
const movieModal = document.getElementById("movieModal");
const modalContent = document.getElementById("modalContent");

movieModal.style.display = "none";

document.querySelector(".library-toolbar").style.display = "none";
document.getElementById("genrePills").style.display = "none";
document.querySelector(".results-row").style.display = "none";
document.querySelector(".trivia-section").style.display = "none";
document.querySelector(".collection-stats").style.display = "none";
document.querySelector(".nav-count").style.display = "none";
document.getElementById("navMyList").style.display = "none";
document.querySelector('a[href="#trivia"]').style.display = "none";

document.querySelector(".library-subtitle").textContent =
  "Browse the movies by genre and click a poster for more details.";

function makeMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "poster-button";
  button.setAttribute("aria-label", "Details for " + movie.title);

  button.innerHTML = `
    <img src="${movie.poster}" alt="Poster for ${movie.title}" loading="lazy">
    <span class="poster-fade"></span>
    <span class="poster-bottom">
      <span class="poster-genre">${movie.genre} · ${movie.year}</span>
      <span class="poster-title">${movie.title}</span>
    </span>
  `;

  button.addEventListener("click", function () {
    openMovie(movie);
  });

  card.appendChild(button);
  return card;
}

function renderGenreRows() {
  movieGrid.innerHTML = "";

  const genres = [];

  movies.forEach(function (movie) {
    if (!genres.includes(movie.genre)) {
      genres.push(movie.genre);
    }
  });

  genres.forEach(function (genre) {
    const section = document.createElement("section");
    section.style.gridColumn = "1 / -1";

    const heading = document.createElement("h3");
    heading.textContent = genre + " Movies";
    heading.style.margin = "12px 0";

    const row = document.createElement("div");
    row.className = "movie-grid";

    const genreMovies = movies.filter(function (movie) {
      return movie.genre === genre;
    });

    genreMovies.forEach(function (movie) {
      row.appendChild(makeMovieCard(movie));
    });

    section.appendChild(heading);
    section.appendChild(row);
    movieGrid.appendChild(section);
  });
}

function renderSpotlight() {
  spotlightGrid.innerHTML = "";

  movies.slice(0, 5).forEach(function (movie) {
    spotlightGrid.appendChild(makeMovieCard(movie));
  });
}

function openMovie(movie) {
  selectedMovie = movie;

  modalContent.innerHTML = `
    <div class="modal-hero" style="--modal-image: url('${movie.poster}')">
      <div class="modal-image"></div>
      <div class="modal-hero-copy">
        <h2 id="modalTitle">${movie.title}</h2>
        <div class="modal-quick-facts">
          <span>${movie.year}</span>
          <span>${movie.genre}</span>
        </div>
      </div>
    </div>
    <div class="modal-body">
      <p class="modal-description">${movie.description}</p>
      <p class="credits"><strong>Cast:</strong> ${movie.cast.join(", ")}</p>
      <img src="${movie.poster}" alt="Poster for ${movie.title}" style="width: 125px; max-width: 100%; margin-top: 10px;">
    </div>
  `;

  movieModal.hidden = false;
  movieModal.style.display = "flex";
  movieModal.setAttribute("aria-hidden", "false");

  document.getElementById("closeModalBtn").focus();
}

function closeMovie() {
  selectedMovie = null;
  movieModal.hidden = true;
  movieModal.style.display = "none";
  movieModal.setAttribute("aria-hidden", "true");
}

document.getElementById("closeModalBtn").addEventListener("click", closeMovie);

document.getElementById("modalBackdrop").addEventListener("click", closeMovie);

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !movieModal.hidden) {
    closeMovie();
  }
});

document.getElementById("featuredInfoBtn").addEventListener("click", function () {
  if (movies.length > 0) {
    openMovie(movies[0]);
  }
});

document.getElementById("exploreBtn").addEventListener("click", function () {
  document.getElementById("browse").scrollIntoView({
    behavior: "smooth"
  });
});

document.getElementById("randomBtn").addEventListener("click", function () {
  if (movies.length > 0) {
    const index = Math.floor(Math.random() * movies.length);
    openMovie(movies[index]);
  }
});

movieGrid.textContent = "Loading movies...";

fetch("movies.json")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("Could not load movies.json");
    }
    return response.json();
  })
  .then(function (data) {
    movies = data.movies;

    renderGenreRows();
    renderSpotlight();

    document.getElementById("heroTitle").textContent = movies[0].title;
    document.querySelector(".hero-description").textContent =
      movies[0].description;

    document.querySelector(".hero-facts").textContent =
      movies.length + " MOVIES · " +
      new Set(movies.map(function (movie) {
        return movie.genre;
      })).size + " GENRES";

    document.getElementById("allCount").textContent = movies.length;

    console.log("Movies loaded:", movies.length);
  })
  .catch(function (error) {
    console.log("Error loading movies:", error);
    movieGrid.textContent =
      "Unable to load the movie catalog. Check movies.json and use a local server.";
  });
