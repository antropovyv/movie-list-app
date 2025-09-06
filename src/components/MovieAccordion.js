import React from "react";

function MovieAccordion({ movie, index }) {
  return (
    <div className="accordion">
      <input
        type="checkbox"
        id={`movieToggle-${index}`}
        className="accordion-toggle"
        hidden
      />
      <label htmlFor={`movieToggle-${index}`} className="tab-title">
        {movie.title}
      </label>
      <section className="tab-content">
        <div className="movie-info">
          <div className="movie-poster">Постер фильма</div>
          <div className="movie-details">
            <h3 className="movie-title">
              {movie.title} ({movie.releaseYear})
            </h3>
            <p className="movie-description">
              Это описание фильма {movie.title} режиссера {movie.director} в
              жанре {movie.genre}. Здесь может быть размещено подробное описание
              сюжета, информация об актерах и другие детали.
            </p>
            <div className="movie-meta">
              <span className="meta-item">
                <strong>Жанр:</strong> {movie.genre}
              </span>
              <span className="meta-item">
                <strong>Год:</strong> {movie.releaseYear}
              </span>
              <span className="meta-item">
                <strong>Режиссер:</strong> {movie.director}
              </span>
              <span className="meta-item rating">★ 8.5</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MovieAccordion;
