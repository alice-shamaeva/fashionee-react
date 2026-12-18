import Button from '../../../../components/Button/Button.jsx';

function OrderSummary({ orderPrice, delivery, totalPrice, isPromoApplied, handleCheckout }) {
    return (
        <div className="order">
            <div className="title">Your Order</div>
            <div className="order-price-wrapper">
                <div className="price-row">
                    <div className="name">Order price</div>
                    <div className="price">${orderPrice.toFixed(2)}</div>
                </div>
                <div className="price-row">
                    <div className="name">Discount for promo code</div>
                    <div>{isPromoApplied ? "10%" : "No"}</div>
                </div>
                <div className="price-row delimiter">
                    <div className="name">
                        Delivery <span className="additional">(Aug 02 at 16:00)</span>
                    </div>
                    <div className="price">${delivery.toFixed(2)}</div>
                </div>
                <div className="price-row total">
                    <div className="name">Total</div>
                    <div className="price">${totalPrice.toFixed(2)}</div>
                </div>
            </div>
            <Button variant="checkout" onClick={handleCheckout}>Checkout</Button>
        </div>
    );
}

export default OrderSummary;
