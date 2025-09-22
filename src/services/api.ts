import type { Movie, MovieResponse } from "../types/movies";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string;


const BASE_URL = "https://api.themoviedb.org/3";

export const fetchMovies = async (category: string = "popular"): Promise<Movie[]> => {
    const res = await fetch(`${BASE_URL}/movie/${category}?api_key=${API_KEY}`);
    const data: MovieResponse = await res.json();
    return data.results;
};

export const searchMovies = async (query: string): Promise<Movie[]> => {
    const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
    const data: MovieResponse = await res.json();
    return data.results;
};

export const fetchMovieDetails = async (id: string) => {
    const res = await fetch(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=recommendations`
    );
    return res.json();
};