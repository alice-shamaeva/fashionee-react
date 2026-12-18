import Header from "./components/Header/Header";
import ContentBlock from "./components/ContentBlock/ContentBlock.jsx";
import Footer from "./components/Footer/Footer";
import Showcase from "./pages/Showcase/Showcase.jsx";
import Cart from "./pages/Cart/Cart";
import { useState } from "react";

function App() {
    const [currentPage, setCurrentPage] = useState('shop');
    const pageTitle = currentPage === "shop" ? "Shop" : "Cart";

    return (
        <>
            <Header setCurrentPage={setCurrentPage} />
            <ContentBlock
                title={pageTitle}
                breadcrumbs={["Shop", "Cart"]}
                onPageChange={setCurrentPage}
            />
            {currentPage === 'shop' && <Showcase />}
            {currentPage === 'cart' && <Cart />}
            <Footer />
        </>
    );
}

export default App;
