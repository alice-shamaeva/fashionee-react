import heart from "../../../../assets/heart.svg";
import heartActive from "../../../../assets/heart-active.svg";
import { useContext } from "react";
import FavoritesContext from "../../../../context/FavoritesContext.jsx";
import CartContext from "../../../../context/CartContext.jsx";
import styles from "../../Showcase.module.scss";

function ProductCard({ product }) {
    const { favorites, toggleFavorite } = useContext(FavoritesContext);
    const { cart, addToCart, decreaseQuantity } = useContext(CartContext);
    const isFavorite = favorites.includes(product.id);
    const quantity = cart.find(item => item.id === product.id)?.quantity ?? 0;

    return (
        <div className={styles.product}>
            <div className={styles.photo}>
                <img src={product.image} alt={product.name} />
                <div className={styles.topBar}>
                    <div className={styles.labels}>
                        {product.isSale && <div className={`${styles.label}`}>
                            Sale
                        </div>}
                        {product.isNew && <div className={`${styles.label} ${styles.new}`}>
                            New
                        </div>}
                    </div>
                    <div className={styles.favorites} onClick={() => toggleFavorite(product.id)}>
                        <img src={isFavorite ? heartActive : heart} alt="Heart Icon"/>
                    </div>
                </div>
            </div>
            <div className={styles.info}>
                <div className={styles.name}>
                    {product.name}
                </div>
                <div className="price">
                    <div className="current-price">${product.price.toFixed(2)}</div>
                    {product.oldPrice !== null && <div className="old-price">${product.oldPrice.toFixed(2)}</div>}
                </div>
            </div>
            {quantity === 0 ? (
                <button className={styles.buyButton} type="button" onClick={() => addToCart(product.id)}>
                    Buy
                </button>
                ) : (
                <div className={styles.quantityRegulator}>
                    <button className={styles.countButton} type="button" onClick={() => decreaseQuantity(product.id)}>-</button>
                    {quantity}
                    <button className={styles.countButton} type="button" onClick={() => addToCart(product.id)}>+</button>
                </div>
            )}
        </div>
    );
}

export default ProductCard;
