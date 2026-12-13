import React from "react";
import {useHistory} from "react-router-dom";
const ProductCard = ({ product }) => {
    const history = useHistory();
    return (
        <div className="product-card">
            <img src={product.image} alt={product.title} className="product-card__image" />
            <h3>{product.title}</h3>
            <p className="product-card__description">{product.description}</p>
            <p>{product.price} $</p>
            <button className="product-card__button" onClick={() => history.push(`/products/${product.id}`)}>
                Voir le produit
            </button>
        </div>
    )
}

export default ProductCard;