import { supabase } from "../lib/supabase";
import type { Movie } from "../types/movies";

export const addFavorite = async (userId: string, movie: Movie) => {
    const { error } = await supabase.from("favorites").insert([
        {
            user_id: userId,
            movie_id: movie.id,
            movie_title: movie.title,
            movie_poster: movie.poster_path,
        },
    ]);
    if (error) throw error;
};

export const removeFavorite = async (userId: string, movieId: string) => {
    const { error } = await supabase
        .from("favorites")
        .delete()
        .eq("user_id", userId)
        .eq("movie_id", movieId);
    if (error) throw error;
};

export const getFavorites = async (userId: string) => {
    const { data, error } = await supabase
        .from("favorites")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
};


export const getFavoriteMovie = async (movie_id: string) => {
    const {data, error} = await supabase.from("favorites")
    .select('movie_id, movie_title')
    .eq('movie_id', movie_id)
    .single();


    if (error) throw error;

    return data

}
