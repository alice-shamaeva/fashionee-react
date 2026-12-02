import './Cart.css';
import OrderSummary from './components/OrderSummary/OrderSummary.jsx';
import PromoCode from './components/PromoCode/PromoCode.jsx';
import CartList from "./components/CartList/CartList.jsx";

function Cart() {
    const cartProducts = [
        {
            id: 1,
            name: "Fashionee - Cotton Shirt (S)",
            price: 35.99,
            oldPrice: 52.99,
            quantity: 1,
        },
        {
            id: 2,
            name: "Spray wrap skirt",
            price: 110.99,
            oldPrice: null,
            quantity: 1,
        },
    ];

    return (
        <div className="container">
            <div className="cart">
                <div className="order-wrapper">
                    <CartList products={cartProducts} />
                    <PromoCode />
                    <OrderSummary />
                </div>

            </div>
        </div>
    );
}

export default Cart;
