// src/TVShows.jsx
import React, { useState } from 'react';
import './Project.css';  // Make sure your styles are applied consistently here

const tvShows = [
  {
    id: 1,
    title: "AGENT ANAND SANTOSH",
    thumbnail: "public/thumbnails/AAS.jpg",
    videoUrl: "public/Shows/Agent Anand Santosh Trailer _ Shanmukh Jaswanth _ Infinitum Media _ Arun Pawar _ ahaVideoIN.mp4",
  },
  {
    id: 2,
    title: " SAVE THE TIGERS ",
    thumbnail: "public/thumbnails/SAVE THE TIGERS.webp",
    videoUrl: "public/Shows/save the tigers.mp4",
  },
  {
    id: 3,
    title: " #90's A MIDDLE CLASS BIOIC ",
    thumbnail: "public/thumbnails/90-s.png",
    videoUrl: "public/Shows/90's middie class biopic.mp4",
  },
  {
    id: 4,
    title: " STUDENT ",
    thumbnail: "public/thumbnails/STUDENT.jpg",
    videoUrl: "public/shows/student.mp4",
  },
];

const TVShows = () => {
  const [selectedShow, setSelectedShow] = useState(null);

  return (
    <div className="content">
      <h1>TV Shows</h1>
      {!selectedShow ? (
        <div className="movie-list">
          {tvShows.map((show) => (
            <div
              key={show.id}
              className="movie-card"
              onClick={() => setSelectedShow(show)}
            >
              <img src={show.thumbnail} alt={show.title} />
              <p>{show.title}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="player">
          <h2>{selectedShow.title}</h2>
          <video controls autoPlay>
            <source src={selectedShow.videoUrl} type="video/mp4" />
          </video>
          <br />
          <button className="login-btn" onClick={() => setSelectedShow(null)}>
            Back to TV Shows
          </button>
        </div>
      )}
    </div>
  );
};

export default TVShows;
