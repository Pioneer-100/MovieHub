import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './VideoPlayer.css';

const VideoPlayer = () => {
  const { trailerKey } = useParams();
  const navigate = useNavigate();

  // In a real app, you would fetch the video URL based on the ID.
  // For this demo, we'll use a sample video.
  const videoUrl = `https://www.youtube.com/embed/${trailerKey}`;

  return (
    <div className="video-player-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <iframe
        className="video-player"
        src={videoUrl}
        title="Video Player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
      {/* <div className="movie-title-player">
        Now Playing: Movie {id}
      </div> */}
    </div>
  );
};

export default VideoPlayer;
