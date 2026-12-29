import React from "react";
import { Products } from "./ProductDetail";

function PurchasedPage({ purchases, onDelete }) {

    const purchaseList = Array.isArray(purchases) ? purchases : [];

    return (

        <div className="shopping-page">

            <div className="page-heading">
                <span className="eyebrow">ORDER HISTORY</span>
                <h1>My Purchases</h1>
                <p>View the products you have purchased.</p>
            </div>

            {purchaseList.length === 0 ? (

                <div className="empty-state">
                    <h2>No purchases yet</h2>
                    <p>Your purchased products will appear here.</p>
                </div>

            ) : (

                <div className="cart-list">

                    {purchaseList.map((product, index) => {

                        // Find original product using its name
                        const originalProduct = Products.find(
                            item =>
                                item.name.trim().toLowerCase() ===
                                String(product.name).trim().toLowerCase()
                        );

                        // Get the correct original image
                        const imageName = originalProduct?.image;

                        let imageSrc = null;

                        if (imageName) {

                            try {

                                imageSrc = require(
                                    `./Assets/${imageName}.png`
                                );

                            } catch (error) {

                                console.error(
                                    "Product image not found:",
                                    imageName
                                );

                            }

                        }

                        return (

                            <article
                                className="cart-item"
                                key={`${product.id}-${index}`}
                            >

                                {/* Product Image */}

                                <div className="cart-image-wrap">

                                    {imageSrc ? (

                                        <img
                                            src={imageSrc}
                                            alt={product.name}
                                        />

                                    ) : (

                                        <div className="image-fallback">
                                            No image
                                        </div>

                                    )}

                                </div>


                                {/* Product Information */}

                                <div className="cart-item-info">

                                    <span className="item-category">
                                        {product.category || "PRODUCT"}
                                    </span>

                                    <h2 className="cart-product-name">{product.name}</h2>

                                    {product.brand && (

                                        <p className="cart-brand">{product.brand}</p>
                                    )}

                                    <p> Quantity: {product.quantity || 1} </p>

                                    <strong className="cart-product-price">
                                        ₹ {Number( product.totalPrice || product.price).toLocaleString("en-IN")}
                                    </strong>
                                    <p className="delivery-status">✓ Purchase Confirmed</p>
                                </div>

                                {/* Delete Button */}
                                <div className="cart-item-actions">
                                    <button className="btn-remove" onClick={() => onDelete(product.id)}>Delete</button>
                                </div>

                            </article>

                        );

                    })}

                </div>

            )}

        </div>

    );

}

export default PurchasedPage;