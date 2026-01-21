import React from 'react';
import './Loading.css';

const Loading = () => {
  return (
    <div className="loading-container">
      <div className="film-reel">
        <div className="reel left-reel">
          <div className="reel-inner">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="reel-hole"></div>
            ))}
          </div>
        </div>
        
        <div className="film-strip">
          <div className="film-frame"></div>
          <div className="film-frame"></div>
          <div className="film-frame"></div>
        </div>
        
        <div className="reel right-reel">
          <div className="reel-inner">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="reel-hole"></div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="loading-text">
        <span className="letter">L</span>
        <span className="letter">O</span>
        <span className="letter">A</span>
        <span className="letter">D</span>
        <span className="letter">I</span>
        <span className="letter">N</span>
        <span className="letter">G</span>
        <span className="letter">  </span>
        <span className="letter">M</span>
        <span className="letter">O</span>
        <span className="letter">V</span>
        <span className="letter">I</span>
        <span className="letter">E</span>
        <span className="letter">S</span>
        <span className="dots">
          <span className="dot">.</span>
          <span className="dot">.</span>
          <span className="dot">.</span>
        </span>
      </div>
      
      <div className="popcorn-container">
        <div className="popcorn">🍿</div>
      </div>
    </div>
  );
};

export default Loading;
