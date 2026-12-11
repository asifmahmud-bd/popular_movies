// FR011: render each movie as a card.
// Expects movie objects in TMDB format:
// { id, title, poster_path, release_date, vote_average, overview }

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const PLACEHOLDER_IMAGE = "https://placehold.co/500x750?text=No+Image";

function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className =
    "bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden flex flex-col";
  card.dataset.movieId = movie.id;

  // Poster
  const img = document.createElement("img");
  img.src = movie.poster_path
    ? IMAGE_BASE_URL + movie.poster_path
    : PLACEHOLDER_IMAGE;
  img.alt = `Poster of ${movie.title}`;
  img.loading = "lazy";
  img.className = "w-full aspect-[2/3] object-cover bg-gray-200";

  // Text content
  const body = document.createElement("div");
  body.className = "p-4 flex flex-col gap-2 flex-1";

  const title = document.createElement("h3");
  title.className = "text-lg font-semibold leading-tight";
  title.textContent = movie.title;

  const meta = document.createElement("p");
  meta.className = "text-sm text-gray-500 flex justify-between";

  const year = document.createElement("span");
  year.textContent = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "Unknown year";

  const rating = document.createElement("span");
  rating.textContent =
    typeof movie.vote_average === "number"
      ? `⭐ ${movie.vote_average.toFixed(1)}`
      : "No rating";

  meta.append(year, rating);

  const overview = document.createElement("p");
  overview.className = "text-sm text-gray-700 line-clamp-3";
  overview.textContent = movie.overview || "No description available.";

  body.append(title, meta, overview);
  card.append(img, body);

  return card;
}

function renderMovies(movies, container) {
  container.innerHTML = "";

  movies.forEach((movie) => {
    container.appendChild(createMovieCard(movie));
  });
}
