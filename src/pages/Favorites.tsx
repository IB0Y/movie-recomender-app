import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getFavorites } from "../services/favoritesService";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<any[]>([]);
  

  useEffect(() => {
    if (user) {
      getFavorites(user.id).then(setFavorites).catch(console.error);
    }
  }, [user]);

  if (!user) return <p className="text-center text-white">Please log in to view favorites.</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl text-white font-bold mb-4">My Favorites</h2>
      {favorites.length === 0 ? (
        <p className="text-gray-400">No favorites yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {favorites.map((fav) => (
            <MovieCard
              key={fav.movie_id}
              movie={{
                id: fav.movie_id,
                title: fav.movie_title,
                poster_path: fav.movie_poster,
              }}
              isFavorite={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}
