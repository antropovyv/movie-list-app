import React, { useState } from "react";
import MovieFilters from "./components/MovieFilters";
import MovieAccordion from "./components/MovieAccordion";
import "./styles/App.css";

function MovieList() {
  const [movies, setMovies] = useState([
    {
      title: "Movie 1",
      genre: "Action",
      releaseYear: "2020",
      director: "Besson",
    },
    {
      title: "Movie 2",
      genre: "Comedy",
      releaseYear: "2019",
      director: "Rayzanov",
    },
    {
      title: "Movie 3",
      genre: "Action",
      releaseYear: "2021",
      director: "Tarantino",
    },
    {
      title: "Movie 4",
      genre: "Drama",
      releaseYear: "2019",
      director: "Rayzanov",
    },
    {
      title: "Movie 5",
      genre: "Fantasy",
      releaseYear: "2020",
      director: "Besson",
    },
  ]);

  const [filterGenre, setFilterGenre] = useState("");
  const [filterTitle, setFilterTitle] = useState("");
  const [filterReleaseYear, setFilterReleaseYear] = useState("");
  const [filterDirector, setFilterDirector] = useState("");
  const [sortOption, setSortOption] = useState("title");

  const handleFilterGenreChange = (event) => {
    setFilterGenre(event.target.value);
  };

  const handleFilterTitleChange = (event) => {
    setFilterTitle(event.target.value);
  };

  const handleFilterReleaseYearChange = (event) => {
    setFilterReleaseYear(event.target.value);
  };

  const handleFilterDirectorChange = (event) => {
    setFilterDirector(event.target.value);
  };

  const handleSortChange = (event) => {
    setSortOption(event.target.value);
  };

  // Комбинированная фильтрация
  const filteredMovies = movies.filter((movie) => {
    return (
      (filterGenre === "" || movie.genre === filterGenre) &&
      (filterTitle === "" || movie.title === filterTitle) &&
      (filterReleaseYear === "" || movie.releaseYear === filterReleaseYear) &&
      (filterDirector === "" || movie.director === filterDirector)
    );
  });

  // Сортировка
  const sortedMovies = [...filteredMovies].sort((a, b) => {
    if (sortOption === "title") {
      return a.title.localeCompare(b.title);
    } else if (sortOption === "releaseYear") {
      return a.releaseYear.localeCompare(b.releaseYear);
    } else if (sortOption === "genre") {
      return a.genre.localeCompare(b.genre);
    } else if (sortOption === "director") {
      return a.director.localeCompare(b.director);
    }
    return 0;
  });

  return (
    <div className="App">
      <div className="container">
        <h1>Фильмотека</h1>
        <p className="description">
          Найдите свой любимый фильм с помощью фильтров
        </p>

        <MovieFilters
          filterGenre={filterGenre}
          filterTitle={filterTitle}
          filterReleaseYear={filterReleaseYear}
          filterDirector={filterDirector}
          sortOption={sortOption}
          onFilterGenreChange={handleFilterGenreChange}
          onFilterTitleChange={handleFilterTitleChange}
          onFilterReleaseYearChange={handleFilterReleaseYearChange}
          onFilterDirectorChange={handleFilterDirectorChange}
          onSortChange={handleSortChange}
        />

        <div className="movies-list">
          {sortedMovies.length > 0 ? (
            sortedMovies.map((movie, index) => (
              <MovieAccordion
                key={movie.title + index}
                movie={movie}
                index={index}
              />
            ))
          ) : (
            <div className="no-results">
              Фильмы по вашему запросу не найдены
            </div>
          )}
        </div>

        <div className="footer">
          © 2023 Фильмотека | Показано {sortedMovies.length} из {movies.length}{" "}
          фильмов
        </div>
      </div>
    </div>
  );
}

export default MovieList;
