import logo from "../../assets/logo.svg";
import arrow from "../../assets/arrow.svg";
import arrowPink from "../../assets/arrow-pink.svg";
import search from "../../assets/search.svg";
import user from "../../assets/user.svg";
import heart from "../../assets/heart.svg";
import cartIcon from "../../assets/cart.svg";
import styles from './Header.module.scss';
import { useContext } from "react";
import FavoritesContext from "../../context/FavoritesContext.jsx";
import CartContext from "../../context/CartContext.jsx";

function Header({ setCurrentPage }) {
    const { favorites } = useContext(FavoritesContext);
    const { cart } = useContext(CartContext);

    const cartCount = cart.reduce((acc, current) => acc + current.quantity, 0);

    return (
        <header className={styles.header}>
            <div className={styles.leftSide}>
                <div className={styles.logoContainer}>
                    <div className={styles.burgerMenu}>
                        <input type="checkbox" id="burger-checkbox" className={styles.burgerCheckbox}/>
                        <label className={styles.burger} htmlFor="burger-checkbox"></label>
                    </div>
                    <div className={styles.logo}>
                        <img src={logo} alt="Fashionee"/>
                    </div>
                </div>
                <div className={styles.menu}>
                    <div className={styles.menuItem}>
                        <span>Home</span>
                    </div>
                    <div className={styles.menuItem}>
                        <span>Pages</span>
                        <img src={arrow} alt="Arrow Icon" className={styles.arrowDefault}/>
                        <img src={arrowPink} alt="Hover Arrow Icon" className={styles.arrowHover}/>
                    </div>
                    <div className={`${styles.menuItem} ${styles.active}`}>
                        <span>Shop</span>
                        <img src={arrow} alt="Arrow Icon" className={styles.arrowDefault}/>
                        <img src={arrowPink} alt="Hover Arrow Icon" className={styles.arrowHover}/>
                    </div>
                    <div className={styles.menuItem}>
                        <span>Blog</span>
                    </div>
                    <div className={styles.menuItem}>
                        <span>Contact</span>
                    </div>
                </div>
            </div>
            <div className={styles.rightSide}>
                <div className={styles.headerIcon}>
                    <img src={search} alt="Search"/>
                </div>
                <div className={styles.headerIcon}>
                    <img src={user} alt=""/>
                </div>
                <div className={styles.headerIcon}>
                    <img src={heart} alt=""/>
                    <div className={styles.counter}>{favorites.length}</div>
                </div>
                <div className={styles.headerIcon} onClick={() => setCurrentPage("cart")}>
                    <img src={cartIcon} alt=""/>
                    <div className={styles.counter}>{cartCount}</div>
                </div>
            </div>
        </header>
    );
}

export default Header;
