import ProductCard from "../ProductCard/ProductCard.jsx";
import styles from "../../Showcase.module.scss";

function ProductList({ products }) {
    return (
        <div className={styles.products}>
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
            {products.length === 0 && <div>No products found</div>}
        </div>
    );
}

export default ProductList;
