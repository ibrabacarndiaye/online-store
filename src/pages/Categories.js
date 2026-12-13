import React, { useEffect, useState } from "react";
import Navigation from "../components/Navigation";
import axios from "axios";
import ProductList from "../components/ProductList";

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        Promise.all([
            axios.get("https://fakestoreapi.com/products/categories"),
            axios.get("https://fakestoreapi.com/products"),
        ])
            .then(([categoriesRes, productsRes]) => {
                setCategories(categoriesRes.data);
                setProducts(productsRes.data);
            })
            .catch(() => setError("Impossible de charger les données."))
            .finally(() => setLoading(false));
    }, []);

    const produitsFiltres = selectedCategory
        ? products.filter((product) => product.category === selectedCategory)
        : products;

    return (
        <div className="categories">
            <Navigation />
            <div className="category-filter">
                <h2>Filtrer par catégorie</h2>
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    <option value="">Toutes les catégories</option>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </div>
            {error && <p className="state-message" role="alert">{error}</p>}
            {loading ? (
                <p className="state-message">Chargement des produits...</p>
            ) : (
                <ProductList products={produitsFiltres} />
            )}
        </div>
    );
};

export default Categories;
