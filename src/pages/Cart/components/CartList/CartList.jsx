import CartItem from "../CartItem/CartItem.jsx";

function CartList({ products }) {
    return (
        <div className="product-list">
            {products.map((product) => (<CartItem product={product} key={product.id} />))}
        </div>
    );
}

export default CartList;
