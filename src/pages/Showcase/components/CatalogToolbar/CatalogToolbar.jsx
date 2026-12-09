import Sort from "../Sort/Sort.jsx";

function CatalogToolbar({ count, sortOrderChange, sortOrder }) {
    return (
        <div className="sort-and-count">
            <div className="products-count">
                There are <span className="bold">{count}</span> products in this category
            </div>
            <Sort sortOrder={sortOrder} sortOrderChange={sortOrderChange} />
        </div>
    );
}

export default CatalogToolbar;
