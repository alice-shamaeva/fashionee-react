function CartItem({ product }) {

    return (
        <div className="product">
            <div className="photo"></div>
            <div className="product-info">
                <div className="title">{product.name}</div>
                <div className="price-wrapper">
                    <div className="price-and-quantity">
                        <div className="price">
                            {product.oldPrice != null && <div className="old-price">${product.oldPrice.toFixed(2)}</div>}
                            <div className="current-price">${product.price.toFixed(2)}</div>
                        </div>
                        <div className="quantity">
                            <div className="count-button">-</div>
                            <div className="count">{product.quantity}</div>
                            <div className="count-button">+</div>
                        </div>
                    </div>
                    <div className="total-price">${(product.price * product.quantity).toFixed(2)}</div>
                </div>
                <div className="close">X</div>
            </div>
        </div>
    );
}

export default CartItem;
