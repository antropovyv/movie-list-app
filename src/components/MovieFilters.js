import React from "react";

function MovieFilters({
  filterGenre,
  filterTitle,
  filterReleaseYear,
  filterDirector,
  sortOption,
  onFilterGenreChange,
  onFilterTitleChange,
  onFilterReleaseYearChange,
  onFilterDirectorChange,
  onSortChange,
}) {
  return (
    <div className="filters-container">
      <select value={filterGenre} onChange={onFilterGenreChange}>
        <option value="">Все жанры</option>
        <option value="Action">Боевик</option>
        <option value="Comedy">Комедия</option>
        <option value="Drama">Драма</option>
        <option value="Fantasy">Фэнтези</option>
      </select>

      <select value={filterTitle} onChange={onFilterTitleChange}>
        <option value="">Любое название</option>
        <option value="Movie 1">Фильм 1</option>
        <option value="Movie 2">Фильм 2</option>
        <option value="Movie 3">Фильм 3</option>
      </select>

      <select value={filterReleaseYear} onChange={onFilterReleaseYearChange}>
        <option value="">Все годы</option>
        <option value="2019">2019</option>
        <option value="2020">2020</option>
        <option value="2021">2021</option>
      </select>

      <select value={filterDirector} onChange={onFilterDirectorChange}>
        <option value="">Все режиссеры</option>
        <option value="Rayzanov">Рязанов</option>
        <option value="Besson">Бессон</option>
        <option value="Tarantino">Тарантино</option>
      </select>

      <select value={sortOption} onChange={onSortChange}>
        <option value="title">По названию</option>
        <option value="releaseYear">По году выпуска</option>
        <option value="genre">По жанру</option>
        <option value="director">По режиссеру</option>
      </select>
    </div>
  );
}

export default MovieFilters;
