import { useQuery } from "@tanstack/react-query";
import type { Movie } from "../types/movies";
import { fetchMovies, searchMovies } from "../services/api";
import Loader from "../components/Loader";
import MovieList from "../components/MovieList";
import SearchBar from "../components/SearchBar";
import { useMovies } from "../context/MovieContext";
import { useEffect } from "react";


const Home = () => {
    const { state, dispatch } = useMovies();


    const { data: movies, isLoading, isError } = useQuery<Movie[]>({
        queryKey: ["movies"],
        queryFn: () => fetchMovies(),
        staleTime: 1000 * 60 * 5
    });


    const { data: searchedMovies, isError: searchedisError } = useQuery<Movie[]>({
        queryKey: ["movies", state?.searchQuery],
        queryFn: () => searchMovies(state?.searchQuery),
        enabled: !!state?.searchQuery?.length,
        staleTime: 1000 * 60 * 5
    });

    useEffect(() => {
        if (movies?.length && !state?.searchQuery?.length) {
            dispatch({
                type: "SET_MOVIES",
                payload: movies
            })
        }

        if (state?.searchQuery?.length ) {
            dispatch({
                type: "SET_MOVIES",
                payload: searchedMovies|| []
            })
        }
    }, [searchedMovies, movies])

    console.log({searchedMovies, movies: state?.movies});
    

    if (isLoading) {
        return (
            <div className="w-full items-center">
                <Loader message="Please wait, movies loading..." />
            </div>
        )
    }


    if (isError || searchedisError) {
        return (
            <div className="w-full items-center">

                <span> Error occured </span>
            </div>
        )
    }



    console.log({ movies });

    return (
        <div className="m-4">
            <div className="w-full flex items-end">
                <SearchBar />
            </div>
            <MovieList movies={state?.movies || []} sectionTitle="All Movies" />
        </div>
    )
}

export default Home;