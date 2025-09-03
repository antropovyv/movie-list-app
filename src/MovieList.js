import React, { useState } from "react";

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
  ]);

  const [filterGenre, setFilterGenre] = useState("");
  const [filterTitle, setFilterTitle] = useState("");
  const [filterReleaseYear, setFilterReleaseYeare] = useState("");
  const [filterDirector, setFilterDirector] = useState("");

  const [sortOption, setSortOption] = useState("title");

  const [searchStr, setSearch] = useState(" ");

  const handleFilterChange = (event) => {
    setFilterGenre(event.target.value);
  };
  const handleFilterTitle = (event) => {
    setFilterTitle(event.target.value);
  };

  const handleFilterReleaseYear = (event) => {
    setFilterReleaseYeare(event.target.value);
  };
  const handleFilterDirector = (event) => {
    setFilterDirector(event.target.value);
  };

  const handleSortChange = (event) => {
    setSortOption(event.target.value);
  };

  const filteredByValue = (searchStr) => {
    const term = searchStr.toLowerCase().trim();
    return searchStr === "" || term === ""
      ? movies
      : movies.filter((movie) =>
          Object.values(movie).some((val) =>
            typeof val === "string" ? val.toLowerCase().includes(term) : false
          )
        );
  };

  const handleSearch = (event) => {
    setSearch(event.target.value);
    //Искать event.target.value в movie жанрах, титульных
    filteredByValue(event.target.value);
  };

  const filteredByFields = movies.filter((movie) => {
    if (filterGenre) {
      return movie.genre === filterGenre;
    } else if (filterTitle) {
      return movie.title === filterTitle;
    } else if (filterReleaseYear) {
      return movie.releaseYear === filterReleaseYear;
    } else if (filterDirector) {
      return movie.director === filterDirector;
    } else return true;
  });

  const filteredMovies = filteredByValue(searchStr, filteredByFields);
  {
  }

  const sortedMovies = filteredMovies.sort((a, b) => {
    if (sortOption === "title") {
      return a.title.localeCompare(b.title);
    } else if (sortOption === "releaseYear") {
      return a.releaseYear.localeCompare(b.releaseYear);
    } else return true;
  });

  return (
    <div>
      <input
        className="input"
        value={searchStr} // Показываем текущее значение
        onChange={handleSearch} // Обновляем при изменении
        placeholder="Поиск..."
      />

      <select value={filterGenre} onChange={handleFilterChange}>
        <option value="">All Genres</option>
        <option value="Action">Action</option>
        <option value="Comedy">Comedy</option>
      </select>

      <select value={filterTitle} onChange={handleFilterTitle}>
        <option value="">Any Title</option>
        <option value="Movie 1">Movie 1</option>
        <option value="Movie 2">Movie 2</option>
        <option value="Movie 3">Movie 3</option>
      </select>

      <select value={filterReleaseYear} onChange={handleFilterReleaseYear}>
        <option value=""> All period</option>
        <option value="2019"> 2019 </option>
        <option value="2020"> 2020 </option>
        <option value="2021"> 2021 </option>
      </select>

      <select value={filterDirector} onChange={handleFilterDirector}>
        <option value="">All Directors</option>
        <option value="Rayzanov"> Rayzanov </option>
        <option value="Besson"> Besson </option>
        <option value="Tarantino"> Tarantino </option>
      </select>

      <select value={sortOption} onChange={handleSortChange}>
        <option value="title">Sort by Title</option>
        <option value="releaseYear">Sort by Release Year</option>
        <option value="genre">Sort by Genre</option>
        <option value="director">Sort by Director</option>
      </select>
      <ul>
        {sortedMovies.map((movie) => (
          <li key={movie.title}>{movie.title}</li>
          //sortOption вместо
        ))}
      </ul>
    </div>
  );
}

export default MovieList;
