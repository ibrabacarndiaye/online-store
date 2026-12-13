import React, { useEffect, useState } from "react";
import { useParams, useHistory } from "react-router-dom";
import axios from "axios";
import api from "../api";
import { auth } from "../firebaseConfig";

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const history = useHistory();
    const [quantity, setQuantity] = useState(1);
    const [cartMessage, setCartMessage] = useState("");

    const ajouterAuPanier = () => {
        const user = auth.currentUser;
        if (!user) {
            setCartMessage("Please sign in to add a product.");
            return;
        }
        setCartMessage("");
        api.get(`/cart?emailUser=${user.email}`)
            .then((response) => {
                const produitExistant = response.data.find((item) => item.productId === product.id);
                if (produitExistant) {
                    return api.patch(`/cart/${produitExistant.id}`, {
                        quantity: produitExistant.quantity + quantity,
                    }).then(() => setCartMessage("Product added to cart."));
                }
                return api.post("/cart", {
                    productId: product.id,
                    emailUser: user.email,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    quantity,
                }).then(() => setCartMessage("Product added to cart."));
            })
            .then(() => window.dispatchEvent(new Event("cart-updated")))
            .catch(() => setCartMessage("Unable to add the product to cart."));
    };

    useEffect(() => {
        axios.get(`https://fakestoreapi.com/products/${id}`)
            .then((res) => setProduct(res.data))
            .catch(() => setError("Unable to load this product."))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return <p className="state-message">Loading product...</p>;
    }

    if (error) {
        return <p className="state-message" role="alert">{error}</p>;
    }

    return (
        <div className="product-details">
            {product && (
                <>
                    <button className="product-details__back" onClick={() => history.goBack()}>
                        ← Back to products
                    </button>
                    <div className="product-details__content">
                        <img src={product.image} alt={product.title} />
                        <h1>{product.title}</h1>
                        <p><strong>Category:</strong> {product.category}</p>
                        <p>{product.price} $</p>
                        <div className="product-details__rating">
                            <span className="product-details__star">
                                {"★".repeat(Math.round(product.rating.rate))}
                                {"☆".repeat(5 - Math.round(product.rating.rate))}
                            </span>
                            <span className="product-details__review-info">
                                {product.rating.rate} / 5 ({product.rating.count} reviews)
                            </span>
                        </div>
                        <h2>Description</h2>
                        <p>{product.description}</p>
                        <div className="product-details__quantity">
                            <button onClick={() => setQuantity(quantity - 1)} disabled={quantity <= 1}>
                                -
                            </button>
                            <span>{quantity}</span>
                            <button onClick={() => setQuantity(quantity + 1)}>
                                +
                            </button>
                        </div>
                        <button className="product-details__button" onClick={ajouterAuPanier}>
                            Add to cart
                        </button>
                        {cartMessage && <p role="status">{cartMessage}</p>}
                    </div>
                </>
            )}
        </div>
    );
};

export default ProductDetails;
