import MovieCard from "../Components/MovieCard.jsx";
import "../Css/Home.css";
import React, {useState,useEffect} from "react";
import { searchMovies,getPopularMovies } from "../Service/Api.js";

function Home(){
   
    const [searchTerm, setSearchTerm]= useState("");
    const [Movies, setMovies]= useState([]);
    const [error, setError]= useState (null);
    const [loading, setLoading]= useState (true);

    useEffect(() => {
        const loadPopularMovies= async () =>{
            try{
                const popularMovies= await getPopularMovies();
                setMovies(popularMovies);
            }
            catch(error){
                console.error("Error fetching popular movies:", error);
                setError("Failed to load popular movies.");
            }
            finally{
                setLoading  (false);
            }
        } 
            loadPopularMovies();
    }, []);

    const handleSearch = async (e) => {
  e.preventDefault();

  if (!searchTerm.trim()) return;

  setLoading(true);
  setError(null);

  try {
    const results = await searchMovies(searchTerm);
    setMovies(results);
  } catch (err) {
    setError("Failed to search movies");
  } finally {
    setLoading(false);
  }

  setSearchTerm("");
};


    return (
        <div className = "Home-Page">
            <form onSubmit={handleSearch} className="search-form">
  <input
    type="text"
    placeholder="Search Movies..."
    className="search-input"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
  <button type="submit" className="Search-btn">Search</button>
</form>

{loading && <div className="loading">Loading...</div>}

{error && <div className="error">{error}</div>}

{!loading && !error && Movies.length === 0 && (
  <p className="no-results">No movies found</p>
)}

<div className="Movie-Grid">
  {Movies.map(movie => (
    <MovieCard Movie={movie} key={movie.imdbID} />
  ))}
</div>
      
        </div>
    );
}

export default Home;