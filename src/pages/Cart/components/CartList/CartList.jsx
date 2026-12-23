import CartItem from "../CartItem/CartItem.jsx";
import styles from "../../Cart.module.scss";

function CartList({ products }) {
    return (
        <div className={styles.productList}>
            {products.map((product) => (<CartItem product={product} key={product.id} />))}
            {products.length === 0 && <div>Your cart is empty</div>}
        </div>
    );
}

export default CartList;
