import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products, viewMode = "flex" }) => {
    return (
        <div className= {`product-list ${viewMode}-view`}>
            {products.map((product) => (
                <ProductCard key={product.id} product={product} viewMode={viewMode} />
            ))}
        </div>
    )
}

export default ProductList;