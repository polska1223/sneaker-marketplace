import '../Styling/SearchBar.css'

function SearchBar({ search, setSearch }) {

    return (
        <div className="searchBar">
            <input
                type="search"
                placeholder="Zoek op sneakernaam of merk..."
                aria-label="Zoek sneakers"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />
        </div>
    )
}

export default SearchBar