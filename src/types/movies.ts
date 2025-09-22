
export interface Movie {
    id: number;
    title: string;
    poster_path: string | null;
    overview: string;
    release_date: string;
    vote_average: number;
}

export interface MovieResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}


export interface MovieState {
    movies: Movie[];
    selectedMovie: Movie | null;
    searchQuery: string;
};

export type MovieAction =
    | {
        type: "SET_MOVIES";
        payload: Movie[]
    }
    |
    {
        type: "SET_SEARCH_QUERY";
        payload: string
    }
    |
    {
        type: "SET_SELECTED_MOVIE";
        payload: Movie | null
    }


