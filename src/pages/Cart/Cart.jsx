import OrderSummary from "./components/OrderSummary/OrderSummary.jsx";
import PromoCode from "./components/PromoCode/PromoCode.jsx";
import CartList from "./components/CartList/CartList.jsx";
import productsData from "../../data/products.json"
import { useContext, useState } from "react";
import CartContext from "../../context/CartContext.jsx";
import styles from './Cart.module.scss';

function Cart() {
    const productsList = productsData.products;
    const { cart } = useContext(CartContext);
    const [isPromoApplied, setIsPromoApplied] = useState(false);
    const cartProducts = cart.map((item) => {
        const catalogProduct = productsList.find((product) => product.id === item.id);

        return {...catalogProduct, quantity: item.quantity};
    });

    const applyPromoCode = (code) => setIsPromoApplied(code === "carcharodonastra" || code === "ilovereact");

    const orderPrice = cartProducts.reduce((acc, current) => acc + (current.price * current.quantity), 0);
    const discount = isPromoApplied ? (orderPrice * 0.1) : 0;
    const delivery = cartProducts.length > 0 ? 15 : 0;
    const totalPrice = orderPrice - discount + delivery;

    const handleCheckout = () => {
        const order = {
            products: cartProducts,
            orderPrice,
            discount,
            delivery,
            totalPrice,
        }

        console.log(order);
    }

    return (
        <div className="container">
            <div className={styles.cart}>
                <div className={styles.orderWrapper}>
                    <CartList products={cartProducts} />
                    <OrderSummary orderPrice={orderPrice} delivery={delivery} totalPrice={totalPrice} isPromoApplied={isPromoApplied} handleCheckout={handleCheckout} />
                    <PromoCode applyPromoCode={applyPromoCode} />
                </div>
            </div>
        </div>
    );
}

export default Cart;
