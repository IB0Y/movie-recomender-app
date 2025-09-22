import { Link } from "react-router-dom";
import type { Movie } from "../types/movies"
import { useAuth } from "../context/AuthContext";
import { addFavorite, removeFavorite } from "../services/favoritesService";
import { Heart } from "lucide-react";
import { useState } from "react";

interface Props {
  movie: Movie,
  isFavorite?: boolean;
}
const MovieCard = ({ movie, isFavorite = false }: Props) => {

  const { user } = useAuth();
  const [liked, setLiked] = useState(isFavorite);

  const handleFavorite = async () => {
    if (!user) return alert("Please login to add favorites");

    try {
      if (liked) {
        await removeFavorite(user.id, movie.id.toString());
      } else {
        await addFavorite(user.id, movie);
      }
      setLiked(!liked);
    } catch (err) {
      console.error("Error updating favorite:", err);
    }
  };


  return (
    <Link to={`/movie/${movie?.id}`}>
      <div className="bg-gray-800 rounded-lg overflow-hidden shadow hover:scale-105 transition">
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full h-72 object-cover"
          />
        ) : (
          <div className="w-full h-72 flex items-center justify-center bg-gray-700 text-gray-300">
            No Image
          </div>
        )}
        <div className="p-3">
          <h3 className="text-white font-bold text-lg">{movie.title}</h3>
          <div className="flex gap-3">
            <p className="text-gray-400 text-sm">⭐ {movie?.vote_average?.toFixed(1)}</p>

            <button
              onClick={handleFavorite}
              className="hover:bg-red-600 transition p-0 bg-transparent"
            >
              <Heart
                className={`w-5 h-5 bg-transparent ${liked ? "fill-red-500 text-red-500" : "text-white"} hover:text-red-500`}
              />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}


export default MovieCard;