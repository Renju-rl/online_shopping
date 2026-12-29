import React from "react";

function BuyPage({ Buy, onCancel, onConfirm }) {

    if (!Buy) {
        return <h3>No product selected</h3>;
    }

    const imageName = Buy.image;

    let imageSrc = null;

    if (imageName) {

        try {

            imageSrc = require(`./Assets/${imageName}.png`);

        } catch (error) {

            console.error("Image not found:", imageName);

        }

    }

    return (

        <div className="buy-container">

            <h2>Purchase Details</h2>

            <div className="buy-card">

                <div className="buy-product-image">

                    {imageSrc ? (

                        <img
                            src={imageSrc}
                            alt={Buy.name}
                        />

                    ) : (

                        <div>No image</div>

                    )}

                </div>

                <div className="buy-product-info">

                    <h3>{Buy.name}</h3>

                    <p>Brand: {Buy.brand}</p>

                    <p>
                        Price: ₹
                        {Number(Buy.price).toLocaleString("en-IN")}
                    </p>

                    <p>Quantity: {Buy.quantity || 1}</p>

                    <hr />

                    <h4>
                        Total Price: ₹
                        {Number(
                            Buy.totalPrice || Buy.price
                        ).toLocaleString("en-IN")}
                    </h4>

                    <div className="buy-buttons">

                        <button
                            className="btn-cancel"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>

                        <button
                            className="btn-buy"
                            onClick={onConfirm}
                        >
                            Confirm Purchase
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default BuyPage;