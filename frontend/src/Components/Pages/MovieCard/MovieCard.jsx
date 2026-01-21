import React, { useState, useRef } from 'react';
import './MovieCard.css';
import { useNavigate } from 'react-router-dom';

export default function MovieCard({mname,release_date,length, actors, description, poster_path,trailerKey }) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const navigate = useNavigate();

  const trimTextToWords = (text) => {
   const limit=40;
  if (!text) return ""; // Handle cases where text is null or undefined

  const words = text.split(' '); // Split the string into an array of words

  if (words.length <= limit) {
    return text; // Return original text if it's already within the limit
  }

  // Slice the array to the desired limit and join them back into a string
  const trimmedText = words.slice(0, limit).join(' ');

  // Add an ellipsis (...) for trimmed text
  return `${trimmedText}...`;
};

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;
    
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div className="movie-card-container" 
    // onClick={() => navigate(`/player/${mname}`)} 
    // style={{cursor: 'pointer'}}
     >
      <div className="ambient-light" />
      
      <div 
        ref={cardRef}
        className={`movie-card ${isHovered ? 'hovered' : ''}`}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) ${isHovered ? 'translateZ(20px)' : 'translateZ(0)'}`
        }}
      >
        <div className="card-inner">
          {/* Movie poster background */}
          <div 
            className="poster-background"
            style={{
              transform: `translateZ(${isHovered ? '-10px' : '0'})`,
              backgroundImage: poster_path ? `url(https://image.tmdb.org/t/p/w500${poster_path})` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {!poster_path && '🎬'}
          </div>

          {/* Gradient overlay */}
          <div 
            className="gradient-overlay"
            style={{
              transform: `translateZ(${isHovered ? '30px' : '20px'})`
            }}
          />

          {/* Shine effect */}
          <div 
            className="shine-effect"
            style={{
              background: `linear-gradient(to bottom right, 
                transparent 0%, 
                rgba(255, 255, 255, ${isHovered ? '0.2' : '0'}) 45%, 
                transparent 50%)`,
              transform: `translateZ(40px) rotate(${rotation.y * 2}deg)`
            }}
          />

          {/* Content */}
          <div 
            className="card-content"
            style={{
              transform: `translateZ(${isHovered ? '50px' : '30px'})`
            }}
          >
            {/* Rating badge */}
            <div className="rating-badge">
              IMDB 8.9
            </div>

            {/* Title */}
            <h1 className="movie-title">
              {/* Midnight<br/>Chronicles */}
              {mname}
            </h1>

            {/* Metadata */}
            <div className="movie-metadata">
              <span>{release_date}</span>
              <span>•</span>
              <span>{length}</span>
              <span>•</span>
              <span>{actors}</span>
            </div>

            {/* Description */}
            <p className="movie-description">
              {/* A detective's pursuit of truth leads him through the shadows of a city that never sleeps. */}
              {trimTextToWords(description)}
            </p>

            {/* Buttons */}
            <div className="button-group">
              <button className="btn-primary" onClick={() =>
                navigate(`/player/${trailerKey}`)}
                
                >
                WATCH NOW
              </button>
              
              <button className="btn-secondary">
                + LIST
              </button>
            </div>
          </div>

          {/* Decorative border */}
          <div className="card-border" />
        </div>

        {/* Floating elements for depth */}
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="floating-particle"
            style={{
              top: `${20 + i * 25}%`,
              transform: `translateZ(${(i + 1) * -30}px) translateX(${rotation.y * 2}px)`,
              animationDelay: `${i * 0.5}s`,
              '--z': (i + 1) * -30
            }}
          />
        ))}
      </div>
    </div>
  );
}
