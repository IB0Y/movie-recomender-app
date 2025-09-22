import type { Movie } from "../types/movies";
import MovieCard from "./MovieCard";


interface Props {
    movies: Movie[],
    sectionTitle: string
}


const MovieList = ({ movies, sectionTitle }: Props) => {

    return (
        <div className="my-6">
            <h2 className="text-xl font-bold text-white mb-3">{sectionTitle}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {
                    (movies || []).map((movie: Movie) => <MovieCard key={movie?.id} movie={movie} />)
                }
            </div>
        </div>
    )
}

export default MovieList;