 // MoviesList.jsx
import React, { useState } from 'react';
import './Project.css';

const movies = [
  { id: 1, title: "MARCO", thumbnail: "public/thumbnails/1738472442795_MARCO-Gun_2feb_landscape_thumb.jpg", videoUrl: "public/movies/MARCO.mp4" },
  { id: 2, title: "MAHAAN", thumbnail: "public/thumbnails/mahaan-movie-review-1.jpg", videoUrl: "public/movies/MAHAAN.mp4" },
  { id: 3, title: "SARIPODAA SANIVAARAM", thumbnail: "public/thumbnails/Saripodhaa-Sanivaaram-first-show.jpg", videoUrl: "public/movies/SARIPODHAA SANIVAARAM.mp4" },
  { id: 4, title: "GREATEST OF ALL TIME", thumbnail: "public/thumbnails/goat-vijay-1600.avif", videoUrl: "public/movies/GOAT.mp4" },
];

const shows = [
  { id: 1, title: "AGENT ANAND SANTOSH", thumbnail: "public/thumbnails/AAS.jpg", videoUrl: "public/Shows/Agent Anand Santosh Trailer _ Shanmukh Jaswanth _ Infinitum Media _ ahaVideoIN.mp4" },
  { id: 2, title: "SAVE THE TIGERS", thumbnail: "public/thumbnails/SAVE THE TIGERS.webp", videoUrl: "public/Shows/save the tigers.mp4" },
  { id: 3, title: "#90's A MIDDLE CLASS BIOIC", thumbnail: "public/thumbnails/90-s.png", videoUrl: "public/Shows/90's middie class biopic.mp4" },
  { id: 4, title: "STUDENT", thumbnail: "public/thumbnails/STUDENT.jpg", videoUrl: "public/shows/student.mp4" },
];

const MoviesList = ({ searchQuery = "" }) => {
  const [selectedMedia, setSelectedMedia] = useState(null);

  const allMedia = [...movies, ...shows];

  const filtered = searchQuery
    ? allMedia.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allMedia;

  if (selectedMedia) {
    return (
      <div className="player">
        <h2>{selectedMedia.title}</h2>
        <video width="100%" height="auto" controls autoPlay>
          <source src={selectedMedia.videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <br />
        <button className="login-btn" onClick={() => setSelectedMedia(null)}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="content">
      {filtered.length === 0 ? (
        <h2 style={{ textAlign: "center", marginTop: "40px" }}>No results found.</h2>
      ) : (
        <>
          <h1>StreamSphere Picks</h1>
          <p>Watch movies and shows in HD, exclusively on StreamSphere</p>

          <div className="movie-list">
            {filtered.map(item => (
              <div key={item.id} className="movie-card" onClick={() => setSelectedMedia(item)}>
                <img src={item.thumbnail} alt={item.title} />
                <p>{item.title}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MoviesList;