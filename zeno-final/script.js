let movies = [];

let savedMovies = [];

let previousButton = null;

 

const movieGrid = document.getElementById("movieGrid");

const spotlightGrid = document.getElementById("spotlightGrid");

const movieModal = document.getElementById("movieModal");

const modalContent = document.getElementById("modalContent");

const closeModalBtn = document.getElementById("closeModalBtn");

const searchInput = document.getElementById("searchInput");

const genreSelect = document.getElementById("genreSelect");

const myListSection = document.getElementById("myListSection");

const myListRow = document.getElementById("myListRow");

 

try {

  const storedList = JSON.parse(localStorage.getItem("zenoMyList") || "[]");

  if (Array.isArray(storedList)) {

    savedMovies = storedList;

  }

} catch (error) {

  savedMovies = [];

}

 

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

 

function getGenres(movieList) {

  const genres = [];

 

  movieList.forEach(function (movie) {

    if (!genres.includes(movie.genre)) {

      genres.push(movie.genre);

    }

  });

 

  return genres;

}

 

function renderGenreRows(movieList) {

  movieGrid.innerHTML = "";

  const genres = getGenres(movieList);

 

  genres.forEach(function (genre) {

    const section = document.createElement("section");

    section.className = "genre-section";

 

    const heading = document.createElement("h3");

    heading.textContent = genre + " Movies";

 

    const row = document.createElement("div");

    row.className = "genre-row";

 

    movieList.forEach(function (movie) {

      if (movie.genre === genre) {

        row.appendChild(makeMovieCard(movie));

      }

    });

 

    section.appendChild(heading);

    section.appendChild(row);

    movieGrid.appendChild(section);

  });

}

 

function renderFeaturedMovies() {

  spotlightGrid.innerHTML = "";

 

  movies.slice(0, 5).forEach(function (movie) {

    spotlightGrid.appendChild(makeMovieCard(movie));

  });

}

 

function fillGenreSelect() {

  const genres = getGenres(movies);

 

  genres.forEach(function (genre) {

    const option = document.createElement("option");

    option.value = genre;

    option.textContent = genre;

    genreSelect.appendChild(option);

  });

}

 

function updateMovieResults() {

  const searchText = searchInput.value.trim().toLowerCase();

  const chosenGenre = genreSelect.value;

 

  const matchingMovies = movies.filter(function (movie) {

    const matchesSearch = movie.title.toLowerCase().includes(searchText);

    const matchesGenre = chosenGenre === "all" || movie.genre === chosenGenre;

    return matchesSearch && matchesGenre;

  });

 

  renderGenreRows(matchingMovies);

  document.getElementById("emptyState").hidden = matchingMovies.length !== 0;

  document.getElementById("resultsText").textContent =

    matchingMovies.length + (matchingMovies.length === 1 ? " movie found" : " movies found");

}

 

function renderMyList() {

  myListRow.innerHTML = "";

 

  const listMovies = movies.filter(function (movie) {

    return savedMovies.includes(movie.title);

  });

 

  listMovies.forEach(function (movie) {

    myListRow.appendChild(makeMovieCard(movie));

  });

 

  myListSection.hidden = listMovies.length === 0;

  document.getElementById("navMyList").hidden = listMovies.length === 0;

}

 

function isSaved(movie) {

  return savedMovies.includes(movie.title);

}

 

function toggleMyList(movie) {

  if (isSaved(movie)) {

    savedMovies = savedMovies.filter(function (title) {

      return title !== movie.title;

    });

  } else {

    savedMovies.push(movie.title);

  }

 

  try {

    localStorage.setItem("zenoMyList", JSON.stringify(savedMovies));

  } catch (error) {

    console.log("Unable to save My List in this browser.");

  }

 

  renderMyList();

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

 

  const saveButton = document.createElement("button");

  saveButton.type = "button";

  saveButton.className = "button button-primary modal-save";

 

  function updateSaveButton() {

    saveButton.textContent = isSaved(movie) ? "Remove from My List" : "Add to My List";

    saveButton.setAttribute("aria-pressed", isSaved(movie) ? "true" : "false");

  }

 

  updateSaveButton();

  saveButton.addEventListener("click", function () {

    toggleMyList(movie);

    updateSaveButton();

  });

 

  text.appendChild(title);

  text.appendChild(facts);

  text.appendChild(description);

  text.appendChild(cast);

  text.appendChild(saveButton);

  content.appendChild(poster);

  content.appendChild(text);

  modalContent.appendChild(content);

 

  movieModal.hidden = false;

  movieModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  closeModalBtn.focus();

}

 

function closeMovie() {

  if (movieModal.hidden) {

    return;

  }

 

  movieModal.hidden = true;

  movieModal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

 

  if (previousButton && previousButton.isConnected) {

    previousButton.focus();

  } else {

    document.getElementById("featuredInfoBtn").focus();

  }

  previousButton = null;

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

 

searchInput.addEventListener("input", updateMovieResults);

genreSelect.addEventListener("change", updateMovieResults);

 

document.getElementById("resetFiltersBtn").addEventListener("click", function () {

  searchInput.value = "";

  genreSelect.value = "all";

  updateMovieResults();

  searchInput.focus();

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

    fillGenreSelect();

    renderFeaturedMovies();

    renderMyList();

    searchInput.disabled = false;

    genreSelect.disabled = false;

    updateMovieResults();

 

    document.getElementById("heroTitle").textContent = movies[0].title;

    document.getElementById("heroDescription").textContent = movies[0].description;

    document.getElementById("heroFacts").textContent =

      movies.length + " MOVIES · " + getGenres(movies).length + " GENRES";

    document.getElementById("movieCount").textContent = movies.length + " movies";

    document.getElementById("loadingMessage").hidden = true;

 

    console.log("Movies loaded:", movies.length);

  })

  .catch(function (error) {

    console.error("Error loading movies:", error);

    document.getElementById("loadingMessage").textContent =

      "Unable to load movies. Check movies.json and your website URL.";

  });
