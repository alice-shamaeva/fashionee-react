import Button from "../../../../components/Button/Button.jsx";
import styles from "../../Cart.module.scss";

function OrderSummary({ orderPrice, delivery, totalPrice, isPromoApplied, handleCheckout }) {
    return (
        <div className={styles.order}>
            <div className={styles.title}>Your Order</div>
            <div className={styles.orderPriceWrapper}>
                <div className={styles.priceRow}>
                    <div className={styles.name}>Order price</div>
                    <div className={`price ${styles.price}`}>${orderPrice.toFixed(2)}</div>
                </div>
                <div className={styles.priceRow}>
                    <div className={styles.name}>Discount for promo code</div>
                    <div>{isPromoApplied ? "10%" : "No"}</div>
                </div>
                <div className={`${styles.priceRow} ${styles.delimiter}`}>
                    <div className={styles.name}>
                        Delivery <span className={styles.additional}>(Aug 02 at 16:00)</span>
                    </div>
                    <div className={`price ${styles.price}`}>${delivery.toFixed(2)}</div>
                </div>
                <div className={`${styles.priceRow} ${styles.total}`}>
                    <div className={styles.name}>Total</div>
                    <div className={`price ${styles.price}`}>${totalPrice.toFixed(2)}</div>
                </div>
            </div>
            <Button variant="checkout" onClick={handleCheckout}>Checkout</Button>
        </div>
    );
}

export default OrderSummary;
