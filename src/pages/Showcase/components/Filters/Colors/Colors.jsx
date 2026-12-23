import { useContext } from "react";
import FiltersContext from "../../../FiltersContext.jsx";
import styles from "../../../Showcase.module.scss";

function Colors() {
    const { availableColors, selectedColors, selectedColorsChange } = useContext(FiltersContext);

    return (
        <div className={styles.sidebarItem}>
            <div className={styles.sidebarTitle}>Colors</div>
            <div className={styles.sidebarContent}>
                <div className={styles.colors}>
                    {availableColors.map((color) => {
                        return (
                            <div key={color}>
                                <input type="checkbox" className={styles.colorCheckbox} id={color} name={color}
                                       value={color} checked={selectedColors.includes(color)} onChange={() => selectedColorsChange(color)} />
                                <label htmlFor={color} className={styles.colorName}>{color}</label>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Colors;
