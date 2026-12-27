// import React from "react";

// function PurchasedPage({ purchases, onDelete }) {

//     return (
//         <div className="cart-list">

//             <h2>My Purchases</h2>

//             {purchases.length === 0 ? (
//                 <p>You haven't purchased any products yet.</p>
//             ) : (
//                 purchases.map((product) => (

//                     <div key={product.id} className="cart-item">

//                         <h3>{product.name}</h3>

//                         <p>Price: ₹{product.price}</p>

//                         <p>Delivery: Within 5 days</p>

//                         <button
//                             className="btn-remove"
//                             onClick={() => onDelete(product.id)}
//                         >
//                             Delete
//                         </button>

//                     </div>

//                 ))
//             )}

//         </div>
//     );
// }

// export default PurchasedPage;

import React from "react";
import { Products } from "./ProductDetail";

function PurchasedPage({ purchases, onDelete }) {

    return (

        <div className="shopping-page">

            <div className="page-heading">
                <span className="eyebrow">ORDER HISTORY</span>
                <h1>My Purchases</h1>
                <p>View the products you have purchased.</p>
            </div>

            {purchases.length === 0 ? (

                <div className="empty-state">
                    <h2>No purchases yet</h2>
                    <p>Your purchased products will appear here.</p>
                </div>

            ) : (

                <div className="cart-list">

                    {purchases.map((product, index) => {

                        const originalProduct = Products.find(
                            item =>
                                String(item.id) === String(product.id)
                        );

                        const imageName =
                            product.image || originalProduct?.image;

                        let imageSrc = null;

                        if (imageName) {
                            try {
                                imageSrc = require(
                                    `./Assets/${imageName}.png`
                                );
                            } catch (error) {
                                console.error(
                                    "Image not found:",
                                    imageName
                                );
                            }
                        }

                        return (

                            <article
                                className="cart-item"
                                key={`${product.id}-${index}`}
                            >

                                <div className="cart-image-wrap">

                                    {imageSrc ? (

                                        <img
                                            src={imageSrc}
                                            alt={product.name}
                                        />

                                    ) : (

                                        <div>No image</div>

                                    )}

                                </div>

                                <div className="cart-item-info">

                                    <span className="item-category">
                                        {product.category || "PRODUCT"}
                                    </span>

                                    <h2 className="cart-product-name">
                                        {product.name}
                                    </h2>

                                    <p className="cart-brand">
                                        {product.brand}
                                    </p>

                                    <p>
                                        Quantity: {product.quantity || 1}
                                    </p>

                                    <strong className="cart-product-price">
                                        ₹
                                        {Number(
                                            product.totalPrice ||
                                            product.price
                                        ).toLocaleString("en-IN")}
                                    </strong>

                                    <p className="delivery-status">
                                        ✓ Purchase Confirmed
                                    </p>

                                </div>

                                <div className="cart-item-actions">

                                    <button
                                        className="btn-remove"
                                        onClick={() => onDelete(product.id)}
                                    >
                                        Delete
                                    </button>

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