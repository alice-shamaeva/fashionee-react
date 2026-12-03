import {useEffect, useState} from "react";
import FavoritesContext from "./FavoritesContext.jsx";

function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState(() => {
        const data = localStorage.getItem("favorites");
        if (data) {
            return JSON.parse(data);
        } else return [];
    });

    const toggleFavorite = (id) => {
        setFavorites((prevState) => {
            if (prevState.includes(id)) {
                return prevState.filter(fav => fav !== id);
            }
            return [...prevState, id];

        })
    }

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    return (
        <FavoritesContext.Provider value={{favorites, toggleFavorite}}>
            {children}
        </FavoritesContext.Provider>
    );
}

export default FavoritesProvider;
