import { createContext, useContext, useReducer } from "react";
import {  type MovieAction, type MovieState } from "../types/movies";



export interface MovieContextType {
    state: MovieState,
    dispatch: React.Dispatch<MovieAction>
}

const initialState: MovieState = {
    movies: [],
    searchQuery: "",
    selectedMovie: null
};


const movieReducer = (state: MovieState, action: MovieAction): MovieState => {
    switch (action.type) {
        case "SET_MOVIES":
            return {
                ...state,
                movies: action?.payload
            };

        case "SET_SEARCH_QUERY":
            return {
                ...state,
                searchQuery: action?.payload
            };

        case "SET_SELECTED_MOVIE":
            return {
                ...state,
                selectedMovie: action?.payload
            }
        default:
            return state;
    }
}


const MovieContext = createContext<MovieContextType | undefined>(undefined);


export const MovieProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
  }) => {
    const [state, dispatch] = useReducer(movieReducer, initialState);
    return (
      <MovieContext.Provider value={{ state, dispatch }}>
        {children}
      </MovieContext.Provider>
    );
  };



  export const useMovies = (): MovieContextType => {
    const context = useContext(MovieContext);

    if(!context) {
        throw new Error("useMovies must be applied within MovieProvider");
    }

    return context;
  }