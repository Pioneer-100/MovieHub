import "./Home.css";
import { useState, useEffect } from 'react';
import AccountMenu from "../AccountMenu/AccountMenu";
import MovieCard from "../MovieCard/MovieCard";
import Loading from '../Loading/Loading'

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_KEY = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5NWM0YTQ2NTVmYTk4YzcxODFlODA0MjhlNzQ0NGEwMSIsIm5iZiI6MTc2NTY1NTQ2Ni44ODk5OTk5LCJzdWIiOiI2OTNkYzNhYTlhYzlhMWQ1MTM2MWEwYTUiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0._z8sQFdkQo72TgUmIs3cPfmOW5AoVAT3-Tmjnkl0ek8';

  // Function to fetch trailer for a specific movie
  const fetchTrailer = async (movieId) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
        {
          headers: {
            Authorization: `Bearer ${API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );
      const data = await response.json();
      
      if (data.results && data.results.length > 0) {
        // Find official trailer first, or any trailer, or first video
        const trailer = data.results.find(
          video => video.type === "Trailer" && video.site === "YouTube" && video.official === true
        ) || data.results.find(
          video => video.type === "Trailer" && video.site === "YouTube"
        ) || data.results.find(
          video => video.site === "YouTube"
        );
        
        return trailer ? trailer.key : null;
      }
      return null;
    } catch (error) {
      console.error(`Error fetching trailer for movie ${movieId}:`, error);
      return null;
    }
  };

  // Function to fetch movie details (including runtime)
  const fetchMovieDetails = async (movieId) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}?language=en-US`,
        {
          headers: {
            Authorization: `Bearer ${API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );
      const data = await response.json();
      return data.runtime || null;
    } catch (error) {
      console.error(`Error fetching details for movie ${movieId}:`, error);
      return null;
    }
  };

  // Function to fetch cast for a specific movie
  // const fetchCast = async (movieId) => {
  //   try {
  //     const response = await fetch(
  //       `https://api.themoviedb.org/3/movie/${movieId}/credits?language=en-US`,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${API_KEY}`,
  //           'Content-Type': 'application/json'
  //         }
  //       }
  //     );
  //     const data = await response.json();
      
  //     if (data.cast && data.cast.length > 0) {
  //       // Get top 3 actors
  //       const topActors = data.cast.slice(0, 3).map(actor => actor.name);
  //       return topActors.join(', ');
  //     }
  //     return 'Unknown';
  //   } catch (error) {
  //     console.error(`Error fetching cast for movie ${movieId}:`, error);
  //     return 'Unknown';
  //   }
  //};

  // Helper function to convert runtime to hours and minutes
  const formatRuntime = (runtime) => {
    if (!runtime) return 'N/A';
    const hours = Math.floor(runtime / 60);
    const minutes = runtime % 60;
    return `${hours}h ${minutes}m`;
  };

  useEffect(() => {
    const API_URL = `https://api.themoviedb.org/3/movie/popular?language=en-US&page=1`;

    fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      }
    })
      .then(response => response.json())
      .then(async (data) => {
        if (data.results) {
          // Fetch trailers, runtime, and cast for all movies
          const moviesWithDetails = await Promise.all(
            data.results.map(async (movie) => {
              const [trailerKey, runtime, cast] = await Promise.all([
                fetchTrailer(movie.id),
                fetchMovieDetails(movie.id),
                //fetchCast(movie.id)
              ]);
              
              return {
                ...movie,
                trailerKey: trailerKey,
                runtime: runtime,
                cast: cast
              };
            })
          );
          setMovies(moviesWithDetails);
        }
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching movies:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="Homepage">
      <div className="header">
        <div className="header-text">
          LIBRARY OF MOVIES PERFECTLY SELECTED FOR <span className="strong">YOU</span>
        </div>
        <div className="underline"></div>

        {/* Account dropdown */}
        <AccountMenu />
      </div>

      <div className="movie-card-wrapper">
        <div className="movie">
          {loading ? 
          <Loading/>
          : (
            movies.map(movie => (
              <MovieCard
                key={movie.id}
                mname={movie.title}
                release_date={movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}
                length={formatRuntime(movie.runtime)}
                actors={movie.cast}
                description={movie.overview}
                poster_path={movie.poster_path}
                trailerKey={movie.trailerKey}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;