import Button from "../../../../components/Button/Button.jsx";
import Colors from "./Colors/Colors.jsx";
import Price from "./Price/Price.jsx";
import Categories from "./Categories/Categories.jsx";
import { useContext } from "react";
import FiltersContext from "../../FiltersContext.jsx";
import styles from "../../Showcase.module.scss";

function Filters() {
    const { applyFilters } = useContext(FiltersContext);

    return (
        <div className={styles.mobileFilters}>
            <input type="checkbox" id="filters-toggle" className={styles.filtersCheckbox}/>

            <label htmlFor="filters-toggle" className={styles.filtersLabel}>
                Filters
                <span className={styles.filtersArrow}></span>
            </label>

            <div className={styles.filtersContent}>
                <Categories />

                <Price />

                <Colors />

                <div className={styles.sidebarItem}>
                    <Button onClick={applyFilters}>Apply Filter</Button>
                </div>
            </div>
        </div>
    )
}

export default Filters;
