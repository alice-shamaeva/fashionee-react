 import FavoritesContext from "./FavoritesContext.jsx";
import useLocalStorage from "../hooks/useLocalStorage.jsx";

function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useLocalStorage("favorites", []);

    const toggleFavorite = (id) => {
        setFavorites((prevState) => {
            if (prevState.includes(id)) {
                return prevState.filter(fav => fav !== id);
            }
            return [...prevState, id];

        })
    }

    return (
        <FavoritesContext.Provider value={{favorites, toggleFavorite}}>
            {children}
        </FavoritesContext.Provider>
    );
}

export default FavoritesProvider;
