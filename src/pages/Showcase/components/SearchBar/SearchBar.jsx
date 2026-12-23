import search from "../../../../assets/search.svg";
import styles from "../../Showcase.module.scss";

function SearchBar({ searchQuery, searchChange }) {
    return (
        <div className={styles.search}>
            <input type="text" placeholder="Search" className={`input ${styles.searchRow}`} value={searchQuery} onChange={(event) => {
                searchChange(event.target.value);
            }}/>
            <img src={search} alt="Search Icon" className={styles.searchIcon}/>
        </div>
    )
}

export default SearchBar;
