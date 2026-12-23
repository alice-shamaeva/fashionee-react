import styles from "../../Showcase.module.scss";

function Sort({ sortOrder, sortOrderChange }) {
    return (
        <div className={styles.sort}>
            <select className="input" onChange={(event) => sortOrderChange(event.target.value)} value={sortOrder}>
                <option value="RELEVANCE">Relevance</option>
                <option value="PRICE_ASC">Price: Low to High</option>
                <option value="PRICE_DESC">Price: High to Low</option>
                <option value="NAME_ASC">Name: A–Z</option>
                <option value="NAME_DESC">Name: Z–A</option>
            </select>
        </div>
    )
}

export default Sort;
