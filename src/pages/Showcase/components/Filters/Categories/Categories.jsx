import { useContext } from "react";
import FiltersContext from "../../../FiltersContext.jsx";
import styles from "../../../Showcase.module.scss";

function Categories() {
    const { availableCategories, selectedCategory, selectedCategoryChange } = useContext(FiltersContext)
    return (
        <div className={styles.sidebarItem}>
            <div className={styles.sidebarTitle}>Categories</div>
            <div className={styles.sidebarContent}>
                <ul className={`custom-list ${styles.customList}`}>
                    {availableCategories.map((category) => {
                        return <li className={category === selectedCategory ? `item active` : "item"} key={category} onClick={() => selectedCategoryChange(category)}>{category}</li>;
                    })}
                </ul>
            </div>
        </div>
    )
}

export default Categories;
