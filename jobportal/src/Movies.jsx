import React, { useState } from 'react';
import './Project.css';

const movies = [
  {
    id: 1,
    title: " MARCO ",
    thumbnail: "public/thumbnails/1738472442795_MARCO-Gun_2feb_landscape_thumb.jpg",
    videoUrl: "public/movies/MARCO.mp4",
  },
  {
    id: 2,
    title: " MAHAAN ",
    thumbnail: "public/thumbnails/mahaan-movie-review-1.jpg",
    videoUrl: "public/movies/MAHAAN.mp4",
  },
  {
    id: 3,
    title: " SARIPODAA SANIVAARAM ",
    thumbnail: "public/thumbnails/Saripodhaa-Sanivaaram-first-show.jpg",
    videoUrl: "public/movies/SARIPODHAA SANIVAARAM.mp4",
  },
  {
    id: 4,
    title: " GREATEST OF ALL TIME ",
    thumbnail: "public/thumbnails/goat-vijay-1600.avif",
    videoUrl: "public/movies/GOAT.mp4",
  },
];

const Movies = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <div className="content">
      <h1>Movies</h1>
      {!selectedMovie ? (
        <div className="movie-list">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="movie-card"
              onClick={() => setSelectedMovie(movie)}
            >
              <img src={movie.thumbnail} alt={movie.title} />
              <p>{movie.title}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="player">
          <h2>{selectedMovie.title}</h2>
          <video controls autoPlay>
            <source src={selectedMovie.videoUrl} type="video/mp4" />
          </video>
          <br />
          <button className="login-btn" onClick={() => setSelectedMovie(null)}>
            Back to Movies
          </button>
        </div>
      )}
    </div>
  );
};

export default Movies;
