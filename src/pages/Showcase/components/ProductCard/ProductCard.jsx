import heart from "../../../../assets/heart.svg";
import heartActive from "../../../../assets/heart-active.svg";
import { useContext } from "react";
import FavoritesContext from "../../../../context/FavoritesContext.jsx";
import CartContext from "../../../../context/CartContext.jsx";

function ProductCard({ product }) {
    const { favorites, toggleFavorite } = useContext(FavoritesContext);
    const { cart, addToCart, decreaseQuantity } = useContext(CartContext);
    const isFavorite = favorites.includes(product.id);
    const quantity = cart.find(item => item.id === product.id)?.quantity ?? 0;

    return (
        <div className="product">
            <div className="photo">
                <img src={product.image} alt={product.name} />
                <div className="top-bar">
                    <div className="labels">
                        {product.isSale && <div className="label sale">
                            Sale
                        </div>}
                        {product.isNew && <div className="label new">
                            New
                        </div>}
                    </div>
                    <div className="favorites" onClick={() => toggleFavorite(product.id)}>
                        <img src={isFavorite ? heartActive : heart} alt="Heart Icon"/>
                    </div>
                </div>
            </div>
            <div className="info">
                <div className="name">
                    {product.name}
                </div>
                <div className="price">
                    <div className="current-price">${product.price.toFixed(2)}</div>
                    {product.oldPrice !== null && <div className="old-price">${product.oldPrice.toFixed(2)}</div>}
                </div>
            </div>
            {quantity === 0 ? (
                <button className="buy-button" type="button" onClick={() => addToCart(product.id)}>
                    Buy
                </button>
                ) : (
                <div className="quantity-regulator">
                    <button className="count-button" type="button" onClick={() => decreaseQuantity(product.id)}>-</button>
                    {quantity}
                    <button className="count-button" type="button" onClick={() => addToCart(product.id)}>+</button>
                </div>
            )}
        </div>
    );
}

export default ProductCard;
