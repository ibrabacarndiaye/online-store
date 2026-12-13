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
            setCartMessage("Veuillez vous connecter pour ajouter un produit.");
            return;
        }
        setCartMessage("");
        api.get(`/cart?emailUser=${user.email}`)
            .then((response) => {
                const produitExistant = response.data.find((item) => item.productId === product.id);
                if (produitExistant) {
                    return api.patch(`/cart/${produitExistant.id}`, {
                        quantity: produitExistant.quantity + quantity,
                    }).then(() => setCartMessage("Produit ajouté au panier."));
                }
                return api.post("/cart", {
                    productId: product.id,
                    emailUser: user.email,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    quantity,
                }).then(() => setCartMessage("Produit ajouté au panier."));
            })
            .then(() => window.dispatchEvent(new Event("cart-updated")))
            .catch(() => setCartMessage("Impossible d'ajouter le produit au panier."));
    };

    useEffect(() => {
        axios.get(`https://fakestoreapi.com/products/${id}`)
            .then((res) => setProduct(res.data))
            .catch(() => setError("Impossible de charger ce produit."))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return <p className="state-message">Chargement du produit...</p>;
    }

    if (error) {
        return <p className="state-message" role="alert">{error}</p>;
    }

    return (
        <div className="product-details">
            {product && (
                <>
                    <button className="product-details__back" onClick={() => history.goBack()}>
                        ← Retour aux produits
                    </button>
                    <div className="product-details__content">
                        <img src={product.image} alt={product.title} />
                        <h1>{product.title}</h1>
                        <p><strong>Catégorie :</strong> {product.category}</p>
                        <p>{product.price} $</p>
                        <div className="product-details__rating">
                            <span className="product-details__star">
                                {"★".repeat(Math.round(product.rating.rate))}
                                {"☆".repeat(5 - Math.round(product.rating.rate))}
                            </span>
                            <span className="product-details__review-info">
                                {product.rating.rate} / 5 ({product.rating.count} avis)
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
                            Ajouter au panier
                        </button>
                        {cartMessage && <p role="status">{cartMessage}</p>}
                    </div>
                </>
            )}
        </div>
    );
};

export default ProductDetails;
