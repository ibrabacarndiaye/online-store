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
            .catch(() => setError("Impossible de charger les produits."))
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
                <h2>Trier les produits</h2>
                <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                >
                    <option value="">Par défaut</option>
                    <option value="price-asc">Prix : croissant</option>
                    <option value="price-desc">Prix : décroissant</option>
                </select>
            </div>
            {error && <p className="state-message" role="alert">{error}</p>}
            {loading ? (
                <p className="state-message">Chargement des produits...</p>
            ) : (
                <ProductList products={sortedProducts} />
            )}
        </div>
    );
};

export default Sort;
