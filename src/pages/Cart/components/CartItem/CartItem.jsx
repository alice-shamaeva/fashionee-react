import {useContext} from "react";
import CartContext from "../../../../context/CartContext.jsx";

function CartItem({ product }) {

    const { addToCart, decreaseQuantity, removeFromCart } = useContext(CartContext);

    return (
        <div className="product">
            <div className="photo">
                <img src={product.image} alt={product.name}/>
            </div>
            <div className="product-info">
                <div className="title">{product.name}</div>
                <div className="price-wrapper">
                    <div className="price-and-quantity">
                        <div className="price">
                            {product.oldPrice != null && <div className="old-price">${product.oldPrice.toFixed(2)}</div>}
                            <div className="current-price">${product.price.toFixed(2)}</div>
                        </div>
                        <div className="quantity">
                            <div className="count-button" onClick={() => decreaseQuantity(product.id)}>-</div>
                            <div className="count">{product.quantity}</div>
                            <div className="count-button" onClick={() => addToCart(product.id)}>+</div>
                        </div>
                    </div>
                    <div className="total-price">${(product.price * product.quantity).toFixed(2)}</div>
                </div>
                <div className="close" onClick={() => removeFromCart(product.id)}>X</div>
            </div>
        </div>
    );
}

export default CartItem;
