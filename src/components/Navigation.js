import React, { useCallback, useEffect, useState } from "react";
import { NavLink, useHistory, useLocation } from "react-router-dom";
import { ShoppingCart, LogOut, LayoutGrid, GalleryHorizontal } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
import api from "../api";

const Navigation = ({ onLogOut, onViewChange, activeView, showViewControls = false }) => {
    const history = useHistory();
    const location = useLocation();
    const [cartCount, setCartCount] = useState(0);

    const refreshCartCount = useCallback(() => {
        const user = auth.currentUser;
        if (!user) {
            setCartCount(0);
            return;
        }
        api.get(`/cart?emailUser=${user.email}`)
            .then((response) => {
                const count = response.data.reduce((sum, item) => sum + item.quantity, 0);
                setCartCount(count);
            })
            .catch(() => setCartCount(0));
    }, []);

    useEffect(() => {
        refreshCartCount();
    }, [location.pathname, refreshCartCount]);

    useEffect(() => {
        window.addEventListener("cart-updated", refreshCartCount);
        return () => window.removeEventListener("cart-updated", refreshCartCount);
    }, [refreshCartCount]);

    const handleLogOut = () => {
        signOut(auth)
            .then(() => {
                history.push("/");
            })
            .catch(() => {
                window.alert("Erreur lors de la déconnexion.");
            });
    };

    return (
        <header className="store-header">
            <div className="store-header__inner">
                <NavLink exact to="/allProducts" className="store-brand">
                    <img className="logo-navigation" src="/online-store-logo.png" alt="OnlineStore" />
                </NavLink>
                <nav className="navigation">
                    <NavLink exact to="/allProducts" activeClassName="nav-active">
                        Produits
                    </NavLink>
                    <NavLink exact to="/sort" activeClassName="nav-active">
                        Trier
                    </NavLink>
                    <NavLink exact to="/categories" activeClassName="nav-active">
                        Catégories
                    </NavLink>
                </nav>

                <div className="store-actions">
                    <NavLink
                        exact
                        to="/cart"
                        className="store-action store-action--cart"
                        title="Panier"
                    >
                        <ShoppingCart size={21} />
                        {cartCount > 0 && (
                            <span className="store-action__badge">{cartCount}</span>
                        )}
                    </NavLink>

                    {showViewControls && (
                        <>
                            <button
                                type="button"
                                className={`store-action store-action--flex ${activeView === "flex" ? "active-view" : ""}`}
                                onClick={() => onViewChange && onViewChange("flex")}
                                title="Vue grille"
                            >
                                <LayoutGrid size={21} />
                            </button>

                            <button
                                type="button"
                                className={`store-action store-action--carousel ${activeView === "carousel" ? "active-view" : ""}`}
                                onClick={() => onViewChange && onViewChange("carousel")}
                                title="Vue carrousel"
                            >
                                <GalleryHorizontal size={21} />
                            </button>
                        </>
                    )}

                    <button
                        type="button"
                        className="store-action store-action--logout"
                        onClick={handleLogOut}
                        title="Se déconnecter"
                    >
                        <LogOut size={21} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navigation;
