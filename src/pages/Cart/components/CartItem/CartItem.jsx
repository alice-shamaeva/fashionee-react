import { useContext } from "react";
import CartContext from "../../../../context/CartContext.jsx";
import styles from "../../Cart.module.scss";

function CartItem({ product }) {

    const { addToCart, decreaseQuantity, removeFromCart } = useContext(CartContext);

    return (
        <div className={styles.product}>
            <div className={styles.photo}>
                <img src={product.image} alt={product.name}/>
            </div>
            <div className={styles.productInfo}>
                <div className={styles.title}>{product.name}</div>
                <div className={styles.priceWrapper}>
                    <div className={styles.priceAndQuantity}>
                        <div className="price">
                            {product.oldPrice != null && <div className="old-price">${product.oldPrice.toFixed(2)}</div>}
                            <div className="current-price">${product.price.toFixed(2)}</div>
                        </div>
                        <div className={styles.quantity}>
                            <div className={styles.countButton} onClick={() => decreaseQuantity(product.id)}>-</div>
                            <div className={styles.count}>{product.quantity}</div>
                            <div className={styles.countButton} onClick={() => addToCart(product.id)}>+</div>
                        </div>
                    </div>
                    <div className={styles.totalPrice}>${(product.price * product.quantity).toFixed(2)}</div>
                </div>
                <div className={styles.close} onClick={() => removeFromCart(product.id)}>X</div>
            </div>
        </div>
    );
}

export default CartItem;
