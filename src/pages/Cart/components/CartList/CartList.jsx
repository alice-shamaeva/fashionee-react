import CartItem from "../CartItem/CartItem.jsx";

function CartList({ products }) {
    return (
        <div className="product-list">
            {products.map((product) => (<CartItem product={product} key={product.id} />))}
            {products.length === 0 && <div>Your cart is empty</div>}
        </div>
    );
}

export default CartList;
