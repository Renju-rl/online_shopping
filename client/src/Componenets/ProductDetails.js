// import React, { useState } from "react";
// import { Button, Card } from "react-bootstrap";

// function ProductDetails({ product, onBack, tocart, onBuy }) {

//     const [message, setMessage] = useState("");

//     if (!product) {
//         return <h3>Product not found</h3>;
//     }

//     const handleAddToCart = async () => {
//         const success = await tocart(product);

//         if (success) {
//             setMessage(`${product.name} added to cart successfully!`);
//         } else {
//             setMessage("Unable to add product to cart.");
//         }

//         setTimeout(() => {
//             setMessage("");
//         }, 3000);
//     };

//     const handleBuyNow = () => {
//         onBuy({
//             ...product,
//             quantity: 1,
//             totalPrice: Number(product.price),
//             purchaseType: "direct"
//         });
//     };

//     return (
//         <div className="container my-4">

//             <Button
//                 variant="outline-dark"
//                 className="mb-4"
//                 onClick={onBack}
//             >
//                 ← Back to Products
//             </Button>

//             {message && (
//                 <div className="alert alert-success">
//                     {message}
//                 </div>
//             )}

//             <Card className="shadow-sm p-3">

//                 <div className="row g-4 align-items-center">

//                     <div className="col-md-5 text-center">

//                         {product.image && (
//                             <img
//                                 src={require(`./Assets/${product.image}.png`)}
//                                 alt={product.name}
//                                 className="img-fluid"
//                                 style={{
//                                     maxHeight: "400px",
//                                     objectFit: "contain"
//                                 }}
//                             />
//                         )}

//                     </div>

//                     <div className="col-md-7">

//                         <span className="badge bg-secondary mb-3">
//                             {product.category}
//                         </span>

//                         <h2>{product.name}</h2>

//                         <h5 className="text-muted">
//                             Brand: {product.brand}
//                         </h5>

//                         <hr />

//                         <h3 className="text-danger">
//                             ₹{Number(product.price).toLocaleString("en-IN")}
//                         </h3>

//                         <hr />

//                         <h5>Product Description</h5>

//                         <p className="text-muted">
//                             {product.details || "No product description available."}
//                         </p>

//                         <div className="mt-4 d-flex gap-3 flex-wrap">

//                             <Button
//                                 variant="danger"
//                                 size="lg"
//                                 onClick={handleAddToCart}
//                             >
//                                 Add to Cart
//                             </Button>

//                             <Button
//                                 variant="success"
//                                 size="lg"
//                                 onClick={handleBuyNow}
//                             >
//                                 Buy Now
//                             </Button>

//                         </div>

//                     </div>

//                 </div>

//             </Card>

//         </div>
//     );
// }

// export default ProductDetails;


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
            quantity: 1,
            totalPrice: product.price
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
