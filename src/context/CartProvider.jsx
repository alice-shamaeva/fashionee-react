import CartContext from "./CartContext.jsx";
import { useEffect, useState } from "react";

function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        const data = localStorage.getItem("cart");
        if (data) {
            return JSON.parse(data);
        } else return [];
    });

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const addToCart = (id) => {
        setCart((prevState) => {
            if (prevState.some(item => item.id === id)) {
                return prevState.map((item) => {
                    if (item.id === id) {
                        return { ...item, quantity: item.quantity + 1 };
                    }
                    return item;
                });
            }

            return [...prevState, { id, quantity: 1 }];
        });
    }

    const decreaseQuantity = (id) => {
        setCart((prevState) => {
            const product = prevState.find(item => item.id === id);

            if (!product) {
                return prevState;
            }

            if (product.quantity === 1) {
                return prevState.filter((item) => item.id !== id);
            }

            return prevState.map((item) => {
                if (item.id === id) {
                    return { ...item, quantity: item.quantity - 1 };
                }
                return item;
            });

        });
    };

    const removeFromCart = (id) => {
        setCart((prevState) => prevState.filter(item => item.id !== id));
    };

    return (
        <CartContext.Provider value={{cart, addToCart, decreaseQuantity, removeFromCart}}>
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;
