
let movies = [];
let previousButton = null;

const movieGrid = document.getElementById("movieGrid");
const spotlightGrid = document.getElementById("spotlightGrid");
const movieModal = document.getElementById("movieModal");
const modalContent = document.getElementById("modalContent");
const closeModalBtn = document.getElementById("closeModalBtn");

function makeMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "poster-button";
  button.setAttribute("aria-label", "Details for " + movie.title);

  const poster = document.createElement("img");
  poster.src = movie.poster;
  poster.alt = "Poster for " + movie.title;
  poster.loading = "lazy";

  const information = document.createElement("span");
  information.className = "poster-overlay";

  const genre = document.createElement("span");
  genre.className = "poster-genre";
  genre.textContent = movie.genre + " · " + movie.year;

  const title = document.createElement("span");
  title.className = "poster-title";
  title.textContent = movie.title;

  information.appendChild(genre);
  information.appendChild(title);
  button.appendChild(poster);
  button.appendChild(information);
  card.appendChild(button);

  button.addEventListener("click", function () {
    openMovie(movie);
  });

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
    section.className = "genre-section";

    const heading = document.createElement("h3");
    heading.textContent = genre + " Movies";

    const row = document.createElement("div");
    row.className = "genre-row";

    movies.forEach(function (movie) {
      if (movie.genre === genre) {
        row.appendChild(makeMovieCard(movie));
      }
    });

    section.appendChild(heading);
    section.appendChild(row);
    movieGrid.appendChild(section);
  });

  return genres.length;
}

function renderFeaturedMovies() {
  spotlightGrid.innerHTML = "";

  movies.slice(0, 5).forEach(function (movie) {
    spotlightGrid.appendChild(makeMovieCard(movie));
  });
}

function openMovie(movie) {
  previousButton = document.activeElement;
  modalContent.innerHTML = "";

  const content = document.createElement("div");
  content.className = "modal-top";

  const poster = document.createElement("img");
  poster.className = "modal-poster";
  poster.src = movie.poster;
  poster.alt = "Poster for " + movie.title;

  const text = document.createElement("div");
  text.className = "modal-text";

  const title = document.createElement("h2");
  title.id = "modalTitle";
  title.textContent = movie.title;

  const facts = document.createElement("p");
  facts.className = "modal-facts";
  facts.textContent = movie.year + " · " + movie.genre;

  const description = document.createElement("p");
  description.className = "modal-description";
  description.textContent = movie.description;

  const cast = document.createElement("p");
  cast.className = "modal-cast";
  cast.textContent = "Cast: " + movie.cast.join(", ");

  text.appendChild(title);
  text.appendChild(facts);
  text.appendChild(description);
  text.appendChild(cast);
  content.appendChild(poster);
  content.appendChild(text);
  modalContent.appendChild(content);

  movieModal.hidden = false;
  movieModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  closeModalBtn.focus();
}

function closeMovie() {
  movieModal.hidden = true;
  movieModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (previousButton) {
    previousButton.focus();
  }
}

closeModalBtn.addEventListener("click", closeMovie);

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

fetch("movies.json")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("Could not load movies.json");
    }
    return response.json();
  })
  .then(function (data) {
    if (!Array.isArray(data.movies) || data.movies.length === 0) {
      throw new Error("The movie catalog is empty");
    }

    movies = data.movies;
    renderFeaturedMovies();
    const genreCount = renderGenreRows();

    document.getElementById("heroTitle").textContent = movies[0].title;
    document.getElementById("heroDescription").textContent = movies[0].description;
    document.getElementById("heroFacts").textContent =
      movies.length + " MOVIES · " + genreCount + " GENRES";
    document.getElementById("movieCount").textContent = movies.length + " movies";
    document.getElementById("loadingMessage").hidden = true;

    console.log("Movies loaded:", movies.length);
  })
  .catch(function (error) {
    console.error("Error loading movies:", error);
    document.getElementById("loadingMessage").textContent =
      "Unable to load movies. Check movies.json and your website URL.";
  });
