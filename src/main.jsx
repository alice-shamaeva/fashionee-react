import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import FavoritesProvider from "./context/FavoritesProvider.jsx";
import CartProvider from "./context/CartProvider.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <FavoritesProvider>
            <CartProvider>
                <App />
            </CartProvider>
        </FavoritesProvider>
    </StrictMode>
);
