import { useMovies } from "../context/MovieContext"


const SearchBar = () => {

    const { state, dispatch } = useMovies()

    const handleChange = (query: string) => {
        dispatch({
            type: "SET_SEARCH_QUERY",
            payload: query
        })
    }
    return (
        <div className=" flex w-full p-4 items-center md:itens-end">
            <input
                type="text"
                className="rounded-full px-3 outline-none border-1 h-[40px] border-white w-full md:w-3/6"
                placeholder="Search"
                value={state?.searchQuery}
                onChange={(query) => handleChange(query?.target?.value)}
            />
        </div>
    )
}

export default SearchBar;