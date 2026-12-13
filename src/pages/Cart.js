import React, { useEffect, useState } from "react";
import api from "../api";
import { auth } from "../firebaseConfig";
import Navigation from "../components/Navigation";

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [checkoutState, setCheckoutState] = useState("idle");

    useEffect(() => {
        const user = auth.currentUser;
        if (!user) {
            setLoading(false);
            return;
        }
        api.get(`/cart?emailUser=${user.email}`)
            .then((response) => setCartItems(response.data))
            .catch(() => setErrorMessage("Impossible de charger votre panier."))
            .finally(() => setLoading(false));
    }, []);

    const notifierMiseAJourPanier = () => {
        window.dispatchEvent(new Event("cart-updated"));
    };

    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const supprimerDuPanier = (itemId) => {
        api.delete(`/cart/${itemId}`)
            .then(() => {
                setCartItems((items) => items.filter((item) => item.id !== itemId));
                notifierMiseAJourPanier();
            })
            .catch(() => setErrorMessage("Impossible de supprimer ce produit."));
    };

    const modifierQuantite = (itemId, newQuantity) => {
        setErrorMessage("");
        api.patch(`/cart/${itemId}`, { quantity: newQuantity })
            .then(() => {
                setCartItems((items) =>
                    items.map((item) =>
                        item.id === itemId ? { ...item, quantity: newQuantity } : item
                    )
                );
                notifierMiseAJourPanier();
            })
            .catch(() => setErrorMessage("Impossible de mettre à jour la quantité."));
    };

    const confirmerCommande = () => {
        setCheckoutState("processing");
        setErrorMessage("");
        Promise.all(cartItems.map((item) => api.delete(`/cart/${item.id}`)))
            .then(() => {
                setCartItems([]);
                setCheckoutState("success");
                notifierMiseAJourPanier();
            })
            .catch(() => {
                setCheckoutState("error");
                setErrorMessage("La commande n'a pas pu être finalisée. Réessayez.");
            });
    };

    if (loading) {
        return (
            <div>
                <Navigation />
                <p className="state-message">Chargement de votre panier...</p>
            </div>
        );
    }

    const enConfirmation =
        checkoutState === "confirm" || checkoutState === "processing";

    return (
        <div>
            <Navigation />
            <div className="cart">
                <h1>Mon panier</h1>
                {cartItems.length > 0 && (
                    <p className="cart-subtitle">
                        Vous avez {cartItems.length} article(s) dans votre panier.
                    </p>
                )}

                {checkoutState === "success" && (
                    <div className="cart-success" role="status">
                        Commande confirmée, merci pour votre achat !
                    </div>
                )}

                {errorMessage && (
                    <p className="cart-error" role="alert">
                        {errorMessage}
                    </p>
                )}

                {cartItems.length === 0 ? (
                    checkoutState !== "success" && <p>Votre panier est vide.</p>
                ) : (
                    <div className="cart-layout">
                        <div className="cart-items-container">
                            <div className="cart-items">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="cart-item">
                                        <img src={item.image} alt={item.title} />
                                        <h3>{item.title}</h3>
                                        <p className="cart-item-price">{item.price.toFixed(2)} $</p>
                                        <div className="cart-item-quantity">
                                            <button
                                                onClick={() => modifierQuantite(item.id, item.quantity - 1)}
                                                disabled={item.quantity <= 1}
                                            >
                                                -
                                            </button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => modifierQuantite(item.id, item.quantity + 1)}>
                                                +
                                            </button>
                                        </div>
                                        <button
                                            className="cart-item-remove"
                                            onClick={() => supprimerDuPanier(item.id)}
                                        >
                                            Retirer du panier
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="cart-summary">
                            <h2>Récapitulatif de la commande</h2>
                            <div className="cart-summary-row">
                                <span>Sous-total</span>
                                <span>{total.toFixed(2)} $</span>
                            </div>
                            <div className="cart-summary-row">
                                <span>Livraison</span>
                                <span className="cart-summary-free">Gratuite</span>
                            </div>
                            <div className="cart-summary-total">
                                <span>Total</span>
                                <span>{total.toFixed(2)} $</span>
                            </div>

                            {enConfirmation ? (
                                <div className="cart-checkout">
                                    <p className="cart-checkout__question">
                                        Confirmer la commande ?
                                    </p>
                                    <div className="cart-checkout__actions">
                                        <button
                                            className="cart-summary-checkout"
                                            onClick={confirmerCommande}
                                            disabled={checkoutState === "processing"}
                                        >
                                            {checkoutState === "processing"
                                                ? "Traitement..."
                                                : "Confirmer"}
                                        </button>
                                        <button
                                            className="cart-summary-cancel"
                                            onClick={() => setCheckoutState("idle")}
                                            disabled={checkoutState === "processing"}
                                        >
                                            Annuler
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <button
                                    className="cart-summary-checkout"
                                    onClick={() => setCheckoutState("confirm")}
                                >
                                    Passer à la caisse
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
