import React, { useEffect, useState } from "react";
import Navigation from "../components/Navigation";
import axios from "axios";
import ProductList from "../components/ProductList";

const Sort = () => {
    const [products, setProducts] = useState([]);
    const [sortOption, setSortOption] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get("https://fakestoreapi.com/products")
            .then((res) => setProducts(res.data))
            .catch(() => setError("Unable to load products."))
            .finally(() => setLoading(false));
    }, []);

    const sortedProducts = [...products].sort((a, b) => {
        if (sortOption === "price-asc") {
            return a.price - b.price;
        }
        if (sortOption === "price-desc") {
            return b.price - a.price;
        }
        return 0;
    });

    return (
        <div className="sort">
            <Navigation />
            <div className="sort-filter">
                <h2>Sort products</h2>
                <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                >
                    <option value="">Default</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                </select>
            </div>
            {error && <p className="state-message" role="alert">{error}</p>}
            {loading ? (
                <p className="state-message">Loading products...</p>
            ) : (
                <ProductList products={sortedProducts} />
            )}
        </div>
    );
};

export default Sort;
