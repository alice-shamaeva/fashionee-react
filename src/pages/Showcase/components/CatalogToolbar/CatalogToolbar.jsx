import Sort from "../Sort/Sort.jsx";
import styles from "../../Showcase.module.scss";

function CatalogToolbar({ count, sortOrderChange, sortOrder }) {
    return (
        <div className={styles.sortAndCount}>
            <div>
                There are <span className={styles.bold}>{count}</span> products in this category
            </div>
            <Sort sortOrder={sortOrder} sortOrderChange={sortOrderChange} />
        </div>
    );
}

export default CatalogToolbar;
