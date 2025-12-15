import "../Css/MovieCard.css";
import { useMovieContext } from "../Contexts/MovieContext";

function MovieCard({ Movie }) {
  const { addToFavorites, removeFromFavorites, isFavorite } = useMovieContext();

  const favorite = isFavorite(Movie.imdbID);

  function handleFavoriteClick(e) {
    e.preventDefault();

    if (favorite) {
      removeFromFavorites(Movie.imdbID);
    } else {
      addToFavorites(Movie); // pass FULL movie object
    }
  }

  return (
    <div className="movie-card">
      <div className="Movie-Poster">
        <img
          src={
            Movie.Poster !== "N/A"
              ? Movie.Poster
              : "https://via.placeholder.com/300"
          }
          alt={Movie.Title}
        />
      </div>

      <div className="Movie-OverLay">
        <button className="Fav-btn" onClick={handleFavoriteClick}>
          {favorite ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="movie-info">
        <h3>{Movie.Title}</h3>
        <p>{Movie.Year}</p>
      </div>
    </div>
  );
}

export default MovieCard;
