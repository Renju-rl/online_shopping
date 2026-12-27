// import React, { useState } from "react";

// function CartPage({ Cart, onDelete, onBuy }) {

//     const [quantities, setQuantities] = useState({});

//     const handlequantity = (productId) => {
//         setQuantities(prev => ({
//             ...prev,
//             [productId]: (prev[productId] || 1) + 1
//         }));
//     };

//     const handlequantiydecrese = (productId) => {
//         setQuantities(prev => ({
//             ...prev,
//             [productId]: Math.max((prev[productId] || 1) - 1, 1)
//         }));
//     };

//     const handlebuy = (product) => {
//         const quantity = quantities[product.id] || 1;

//         onBuy({
//             ...product,
//             quantity: quantity,
//             totalPrice: product.price * quantity
//         });
//     };

//     return (
//         <ul className="cart-list">

//             {(Array.isArray(Cart) ? Cart : []).map((product) => {

//                 const quantity = quantities[product.id] || 1;
//                 const totalPrice = product.price * quantity;

//                 return (
//                     <li key={product.id} className="cart-item">

//                         <h2 className="cart-product-name">
//                             {product.name}
//                         </h2>

//                         <p className="cart-product-price">
//                             ₹{totalPrice}
//                         </p>

//                         <div className="cart-actions">

//                             <button
//                                 className="quantity-btn"
//                                 onClick={() => handlequantity(product.id)}
//                             >
//                                 +
//                             </button>

//                             <span className="quantity-value">
//                                 {quantity}
//                             </span>

//                             <button
//                                 className="quantity-btn"
//                                 onClick={() => handlequantiydecrese(product.id)}
//                             >
//                                 -
//                             </button>

//                             <button
//                                 className="btn-remove"
//                                 onClick={() => onDelete(product.id)}
//                             >
//                                 Remove
//                             </button>

//                         </div>

//                         <div className="cart-buy-section">

//                             <button
//                                 className="btn-buy"
//                                 onClick={() => handlebuy(product)}
//                             >
//                                 Buy
//                             </button>

//                         </div>

//                     </li>
//                 );
//             })}

//         </ul>
//     );
// }

// export default CartPage;


import React, { useState } from "react";
import { Products } from "./ProductDetail";


function getProductImage(product) {

    const originalProduct = Products.find(
        item => String(item.id) === String(product.product_id)
    );

    const imageName = originalProduct?.image || product.image;

    if (!imageName) {
        return null;
    }

    try {
        return require(`./Assets/${imageName}.png`);
    } catch (error) {
        console.error("Product image not found:", imageName);
        return null;
    }
}


function CartPage({ Cart, onDelete, onBuy }) {

    const [quantities, setQuantities] = useState({});

    const handleQuantity = (productId, change) => {
        setQuantities(prev => ({
            ...prev,
            [productId]: Math.max(
                (prev[productId] || 1) + change,
                1
            )
        }));
    };

    // const handleBuy = (product) => {
    //     const quantity = quantities[product.id] || 1;

    //     onBuy({
    //         ...product,
    //         quantity,
    //         totalPrice: product.price * quantity
    //     });
    // };

    const handleBuy = (product) => {
        const quantity = quantities[product.id] || 1;
        const image = getProductImage(product);

        onBuy({
            ...product,
            image: Products.find(
                item => String(item.id) === String(product.product_id)
            )?.image,
            quantity,
            totalPrice: Number(product.price) * quantity
        });
    };

    const cartItems = Array.isArray(Cart) ? Cart : [];

    return (
        <section className="shopping-page">

            <div className="page-heading">
                <span className="eyebrow">YOUR SHOPPING</span>
                <h1>Shopping Cart</h1>
                <p>Review your items before placing your order.</p>
            </div>

            {cartItems.length === 0 ? (

                <div className="empty-state">
                    <div className="empty-icon">🛒</div>
                    <h2>Your cart is empty</h2>
                    <p>Explore the store and add something you like.</p>
                </div>

            ) : (

                <div className="cart-list">

                    {cartItems.map(product => {

                        const quantity = quantities[product.id] || 1;
                        const totalPrice = product.price * quantity;
                        const imageSrc = getProductImage(product);

                        return (

                            <article
                                className="cart-item"
                                key={product.id}
                            >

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

                                <div className="cart-item-info">

                                    <span className="item-category">
                                        {product.category || "PRODUCT"}
                                    </span>

                                    <h2 className="cart-product-name">
                                        {product.name}
                                    </h2>

                                    {product.brand && (
                                        <p className="cart-brand">
                                            {product.brand}
                                        </p>
                                    )}

                                    <p className="cart-unit-price">
                                        Unit price: ₹
                                        {Number(product.price).toLocaleString("en-IN")}
                                    </p>

                                    <div className="cart-bottom-row">

                                        <div className="quantity-control">

                                            <button
                                                className="quantity-btn"
                                                onClick={() =>
                                                    handleQuantity(product.id, -1)
                                                }
                                            >
                                                −
                                            </button>

                                            <span className="quantity-value">
                                                {quantity}
                                            </span>

                                            <button
                                                className="quantity-btn"
                                                onClick={() =>
                                                    handleQuantity(product.id, 1)
                                                }
                                            >
                                                +
                                            </button>

                                        </div>

                                        <strong className="cart-product-price">
                                            ₹
                                            {Number(totalPrice).toLocaleString("en-IN")}
                                        </strong>

                                    </div>

                                </div>

                                <div className="cart-item-actions">

                                    <button
                                        className="btn-remove"
                                        onClick={() => onDelete(product.id)}
                                    >
                                        Remove
                                    </button>

                                    <button
                                        className="btn-buy"
                                        onClick={() => handleBuy(product)}
                                    >
                                        Buy now
                                    </button>

                                </div>

                            </article>

                        );

                    })}

                </div>

            )}

        </section>
    );
}

export default CartPage;