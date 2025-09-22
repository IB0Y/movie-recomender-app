import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";
import MovieCard from "../components/MovieCard";
import { fetchMovieDetails } from "../services/api";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { addFavorite, getFavoriteMovie, removeFavorite } from "../services/favoritesService";
import { Heart } from "lucide-react";

const MovieDetails = () => {
    const { id } = useParams<{ id: string }>();
    const { user } = useAuth()
    const [liked, setLiked] = useState(false);

    const { data: movie, isLoading } = useQuery({
        queryKey: ["movie-details", id],
        queryFn: () => fetchMovieDetails(id as string),
        enabled: !!id
    });


    const { data: isFavoriteMovie } = useQuery(
        {
            queryKey: ["fetch_fevorite", movie?.id],
            queryFn: () => getFavoriteMovie(movie?.id),
            enabled: !!movie?.id
        }
    )

    console.log({isFavoriteMovie});
    
    useEffect(() => {
        if (isFavoriteMovie?.movie_id) {
            setLiked(true);
        } else {
            setLiked(false);
        }
    }, [isFavoriteMovie])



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

    if (isLoading) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <Loader message="Loading movie details" />
            </div>
        )
    }

    if (!movie) {
        return <div className="text-white p-6">Loading...</div>
    }
    return (
        <div className="bg-gray-900 min-h-screen p-6 text-white">
            <div className="flex flex-col md:flex-row gap-6 h-fit md:h-[50vh]">
                {movie.poster_path && (
                    <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        className="w-64 rounded-lg shadow md:w-[50%] object-contain"
                    />
                )}
                <div>
                    <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
                    <p className="text-gray-400 mb-4">{movie.release_date}</p>
                    <p className="mb-4">{movie.overview}</p>
                    <p className="font-semibold">⭐ {movie.vote_average.toFixed(1)}</p>

                    <button
                        onClick={handleFavorite}
                        className="flex gap-2 mt-2 hover:bg-red-600 transition p-0 bg-transparent"
                    >
                        Add to Favorites
                        <Heart
                            className={`w-5 h-5 bg-transparent ${liked ? "fill-red-500 text-red-500" : "text-white"} hover:text-red-500`}
                        />
                    </button>
                </div>
            </div>

            {movie.recommendations?.results?.length > 0 && (
                <div className="mt-10">
                    <h2 className="text-2xl font-bold mb-3">Recommended Movies</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                        {movie.recommendations.results.map((rec: any) => (
                            <MovieCard movie={rec} key={rec?.id} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
};

export default MovieDetails;