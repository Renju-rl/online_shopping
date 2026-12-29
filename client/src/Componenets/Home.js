// import React, { useState } from "react";
// import { Button, Card } from "react-bootstrap";
// import { Products } from "./ProductDetail";

// function Home({ tocart, onProductClick }) {

//     const [items] = useState(Products);
//     const [showCategories, setShowCategories] = useState(false);
//     const [selectedCategory, setSelectedCategory] = useState("All");
//     const [message, setMessage] = useState("");

//     const categories = [
//         ...new Set(items.map((product) => product.category))
//     ];

//     const filteredProducts = selectedCategory === "All"
//         ? items
//         : items.filter(
//             (product) => product.category === selectedCategory
//         );

//     const handleAddToCart = async (product) => {

//         const success = await tocart(product);

//         if (success) {
//             setMessage(`${product.name} added to cart successfully!`);

//             setTimeout(() => {
//                 setMessage("");
//             }, 3000);
//         }
//     };

//     const handleReset = () => {
//         setSelectedCategory("All");
//         setShowCategories(false);
//     };

//     return (
//         <div className="home-container">

//             <h2 className="section-title">
//                 Explore Our Products
//             </h2>

//             {message && (
//                 <div className="alert alert-success">
//                     {message}
//                 </div>
//             )}

//             {/* Category Button */}
//             <div className="category-section">

//                 <Button
//                     variant="dark"
//                     onClick={() => setShowCategories(!showCategories)}
//                 >
//                     Categories
//                 </Button>

//                 {selectedCategory !== "All" && (
//                     <Button
//                         variant="danger"
//                         onClick={handleReset}
//                         className="ms-2"
//                     >
//                         Reset
//                     </Button>
//                 )}

//             </div>

//             {/* Categories */}
//             {showCategories && (
//                 <div className="category-list">

//                     {categories.map((category) => (
//                         <Button
//                             key={category}
//                             variant={
//                                 selectedCategory === category
//                                     ? "danger"
//                                     : "outline-dark"
//                             }
//                             onClick={() => setSelectedCategory(category)}
//                             className="m-1"
//                         >
//                             {category}
//                         </Button>
//                     ))}

//                     <Button
//                         variant="success"
//                         onClick={handleReset}
//                         className="m-1"
//                     >
//                         All Products
//                     </Button>

//                 </div>
//             )}

//             {/* Product Cards */}
//             <div className="product-grid">

//                 {filteredProducts.map((prod) => (

//                     <Card
//                         className="product-card"
//                         key={prod.id}
//                         onClick={() => onProductClick(prod)}
//                         style={{ cursor: "pointer" }}
//                     >

//                         {prod.image && (
//                             <div className="card-img-wrapper">

//                                 <Card.Img
//                                     variant="top"
//                                     src={require(`./Assets/${prod.image}.png`)}
//                                     alt={prod.name}
//                                 />

//                             </div>
//                         )}

//                         <Card.Body className="d-flex flex-column justify-content-between">

//                             <div>

//                                 <span className="category-badge">
//                                     {prod.category}
//                                 </span>

//                                 <Card.Title className="product-title">
//                                     {prod.name}
//                                 </Card.Title>

//                                 <p className="text-muted">
//                                     {prod.brand}
//                                 </p>

//                             </div>

//                             <div className="card-footer-content">

//                                 <div className="price-tag">

//                                     <span className="price-label">
//                                         Price
//                                     </span>

//                                     <span className="price-value">
//                                         ₹{Number(prod.price).toLocaleString("en-IN")}
//                                     </span>

//                                 </div>

//                                 <Button
//                                     className="custom-btn"
//                                     variant="danger"
//                                     onClick={(e) => {
//                                         e.stopPropagation();
//                                         handleAddToCart(prod);
//                                     }}
//                                 >
//                                     Add to Cart
//                                 </Button>

//                             </div>

//                         </Card.Body>

//                     </Card>

//                 ))}

//             </div>

//         </div>
//     );
// }

// export default Home;



import React, { useState } from "react";
import { Button, Card } from "react-bootstrap";
import { Products } from "./ProductDetail";

function Home({ tocart, onProductClick }) {

    const [items] = useState(Products);
    const [showCategories, setShowCategories] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [message, setMessage] = useState("");

    // AI Visual Search states
    const [selectedImage, setSelectedImage] = useState(null);
    const [aiResults, setAiResults] = useState(null);
    const [loading, setLoading] = useState(false);

    const categories = [
        ...new Set(items.map((product) => product.category))
    ];

    // Display AI results or normal products
    const filteredProducts = aiResults !== null
        ? aiResults
        : selectedCategory === "All"
            ? items
            : items.filter(
                (product) => product.category === selectedCategory
            );

    const handleAddToCart = async (product) => {

        const success = await tocart(product);

        if (success) {
            setMessage(`${product.name} added to cart successfully!`);

            setTimeout(() => {
                setMessage("");
            }, 3000);
        }
    };

    // AI Visual Search
    const handleVisualSearch = async () => {

        if (!selectedImage) {
            setMessage("Please select an image first.");
            return;
        }

        setLoading(true);
        setMessage("");
        setAiResults(null);

        try {

            const formData = new FormData();

            formData.append("file", selectedImage);

            const response = await fetch(
                "http://127.0.0.1:8000/ai/visual-search",
                {
                    method: "POST",
                    body: formData
                }
            );

            if (!response.ok) {
                throw new Error("Image search failed.");
            }

            const data = await response.json();

            // Match returned IDs with existing products
            const matchedProducts = data.results
                .map((result) =>
                    Products.find(
                        (product) =>
                            Number(product.id) === Number(result.product_id)
                    )
                )
                .filter(Boolean);

            setAiResults(matchedProducts);

            if (matchedProducts.length === 0) {
                setMessage("No matching products found.");
            } else {
                setMessage(
                    `${matchedProducts.length} matching products found!`
                );
            }

        } catch (error) {

            console.error("Visual Search Error:", error);
            setMessage("Unable to search. Please try again.");

        } finally {

            setLoading(false);

        }
    };

    const handleReset = () => {
        setSelectedCategory("All");
        setShowCategories(false);
        setAiResults(null);
        setSelectedImage(null);
        setMessage("");
    };

    return (
        <div className="home-container">

            <h2 className="section-title">
                Explore Our Products
            </h2>

            {message && (
                <div className="alert alert-info">
                    {message}
                </div>
            )}

            {/* AI Visual Search */}
            <div className="ai-search-section">

                <h3>AI Visual Product Search</h3>

                <p>
                    Upload a product image to find visually similar products.
                </p>

                <input
                    type="file"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={(e) => {
                        setSelectedImage(e.target.files[0] || null);
                        setAiResults(null);
                        setMessage("");
                    }}
                />

                <Button
                    variant="primary"
                    className="ms-2"
                    onClick={handleVisualSearch}
                    disabled={loading || !selectedImage}
                >
                    {loading ? "Searching..." : "Search Image"}
                </Button>

                {selectedImage && (
                    <p className="mt-2">
                        Selected: {selectedImage.name}
                    </p>
                )}

            </div>

            {/* Category Button */}
            <div className="category-section">

                <Button
                    variant="dark"
                    onClick={() => setShowCategories(!showCategories)}
                >
                    Categories
                </Button>

                {(selectedCategory !== "All" || aiResults !== null) && (
                    <Button
                        variant="danger"
                        onClick={handleReset}
                        className="ms-2"
                    >
                        Reset
                    </Button>
                )}

            </div>

            {/* Categories */}
            {showCategories && (
                <div className="category-list">

                    {categories.map((category) => (
                        <Button
                            key={category}
                            variant={
                                selectedCategory === category
                                    ? "danger"
                                    : "outline-dark"
                            }
                            onClick={() => {
                                setSelectedCategory(category);
                                setAiResults(null);
                                setMessage("");
                            }}
                            className="m-1"
                        >
                            {category}
                        </Button>
                    ))}

                    <Button
                        variant="success"
                        onClick={handleReset}
                        className="m-1"
                    >
                        All Products
                    </Button>

                </div>
            )}

            {/* Product Cards */}
            <div className="product-grid">

                {filteredProducts.map((prod) => (

                    <Card
                        className="product-card"
                        key={prod.id}
                        onClick={() => onProductClick(prod)}
                        style={{ cursor: "pointer" }}
                    >

                        {prod.image && (
                            <div className="card-img-wrapper">

                                <Card.Img
                                    variant="top"
                                    src={require(`./Assets/${prod.image}.png`)}
                                    alt={prod.name}
                                />

                            </div>
                        )}

                        <Card.Body className="d-flex flex-column justify-content-between">

                            <div>

                                <span className="category-badge">
                                    {prod.category}
                                </span>

                                <Card.Title className="product-title">
                                    {prod.name}
                                </Card.Title>

                                <p className="text-muted">
                                    {prod.brand}
                                </p>

                            </div>

                            <div className="card-footer-content">

                                <div className="price-tag">

                                    <span className="price-label">
                                        Price
                                    </span>

                                    <span className="price-value">
                                        ₹{Number(prod.price).toLocaleString("en-IN")}
                                    </span>

                                </div>

                                <Button
                                    className="custom-btn"
                                    variant="danger"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleAddToCart(prod);
                                    }}
                                >
                                    Add to Cart
                                </Button>

                            </div>

                        </Card.Body>

                    </Card>

                ))}

            </div>

        </div>
    );
}

export default Home;
