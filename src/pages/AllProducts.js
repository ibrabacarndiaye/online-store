import React, { useEffect, useState } from "react";
import Navigation from "../components/Navigation";
import ProductList from "../components/ProductList";
import axios from "axios";

const AllProducts = () => {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [viewMode, setViewMode] = useState("flex");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get("https://fakestoreapi.com/products")
            .then((res) => setProducts(res.data))
            .catch(() => setError("Impossible de charger les produits."))
            .finally(() => setLoading(false));
    }, []);

    const produitsFiltres = products.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="all-products">
            <Navigation onViewChange={setViewMode} activeView={viewMode} showViewControls={true} />
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Rechercher un produit..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            {error && <p className="state-message" role="alert">{error}</p>}
            {loading ? (
                <p className="state-message">Chargement des produits...</p>
            ) : (
                <ProductList products={produitsFiltres} viewMode={viewMode} />
            )}
        </div>
    );
};

export default AllProducts;
