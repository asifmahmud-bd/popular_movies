const BASE_URL = "https://api.themoviedb.org/3";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_TOKEN}`,
  },
};

// Popular movies
const fetchPopularMovies = async (pageNo = 1) => {
  const response = await fetch(
    `${BASE_URL}/movie/popular?language=en-US&page=${pageNo}`,
    options,
  );

  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  const res = await response.json();
  console.log(res);
  //return await response.json();
};

// Search movies
const searchMovies = async (searchMovies, pageNo = 1) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?query=${encodeURIComponent(searchMovies)}&include_adult=false&language=en-US&page=${pageNo}`,
    options,
  );

  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  return await response.json();
};

fetchPopularMovies(1);
searchMovies("Batman");
