import React, { useState } from "react";

function getProductImage(image) {
    try {
        return require(`./Assets/${image}.png`);
    } catch {
        return "";
    }
}

function ProductDetails({ product, onBack, tocart, onBuy }) {
    const [message, setMessage] = useState("");
    const [adding, setAdding] = useState(false);

    if (!product) {
        return <div className="empty-state">Product not found.</div>;
    }

    const imageSrc = getProductImage(product.image);

    const handleAddToCart = async () => {
        setAdding(true);
        try {
            const result = await tocart(product);
            setMessage(result === false ? "Could not add this product. Please try again." : "Added to cart successfully.");
        } catch {
            setMessage("Could not add this product. Please try again.");
        } finally {
            setAdding(false);
        }
    };

    const handleBuyNow = () => {
        onBuy({
            ...product,
            purchaseType: "direct",
            quantity: 1,
            totalPrice: Number(product.price)
        });
    };

    return (
        <section className="product-details-container">
            <button type="button" className="product-back-btn" onClick={onBack}>
                ← Back to products
            </button>

            {message && <div className="product-feedback">{message}</div>}

            <article className="product-details-card">
                <div className="product-details-image">
                    {imageSrc ? (
                        <img src={imageSrc} alt={product.name} />
                    ) : (
                        <div className="image-fallback">Product image unavailable</div>
                    )}
                </div>

                <div className="product-details-info">
                    <span className="product-details-category">
                        {product.category || "PRODUCT"}
                    </span>
                    <h1 className="product-details-name">{product.name}</h1>
                    {product.brand && (
                        <p className="product-details-brand">Brand: {product.brand}</p>
                    )}

                    <p className="product-details-price">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                    </p>

                    <div className="product-details-divider" />

                    <h3 className="product-details-heading">Product details</h3>
                    <p className="product-details-description">
                        {product.details || "No additional product information is available."}
                    </p>

                    <div className="product-details-actions">
                        <button
                            type="button"
                            className="btn-add-cart"
                            onClick={handleAddToCart}
                            disabled={adding}
                        >
                            {adding ? "Adding..." : "Add to cart"}
                        </button>
                        <button
                            type="button"
                            className="btn-buy"
                            onClick={handleBuyNow}
                        >
                            Buy now
                        </button>
                    </div>
                </div>
            </article>
        </section>
    );
}

export default ProductDetails;
