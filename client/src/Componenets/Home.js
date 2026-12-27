// import React, { useState } from "react";
// import { Button, Card } from "react-bootstrap";
// import { Products } from "./ProductDetail";

// function Home({ tocart }) {

//     const [items] = useState(Products);
//     const [showCategories, setShowCategories] = useState(false);
//     const [selectedCategory, setSelectedCategory] = useState("All");
//     const [message, setMessage] = useState("");

//     // Get all unique categories
//     const categories = [
//         ...new Set(items.map((product) => product.category))
//     ];

//     // Filter products based on selected category
//     const filteredProducts = selectedCategory === "All"
//         ? items
//         : items.filter((product) => product.category === selectedCategory);


//     // Handle Add to Cart
//     const handleAddToCart = async (product) => {

//         const success = await tocart(product);

//         if (success) {
//             setMessage(`${product.name} added to cart successfully!`);

//             setTimeout(() => {
//                 setMessage("");
//             }, 3000);
//         }
//     };

//     // Reset category filter
//     const handleReset = () => {
//         setSelectedCategory("All");
//         setShowCategories(false);
//     };

//     return (
//         <div className="home-container">

//             <h2 className="section-title">Explore Our Products</h2>

//             {/* Display success message */}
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

//             {/* Display Categories */}
//             {showCategories && (
//                 <div className="category-list">

//                     {categories.map((category) => (
//                         <Button
//                             key={category}
//                             variant={selectedCategory === category ? "danger" : "outline-dark"}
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

//             {/* Display Products */}
//             <div className="product-grid">

//                 {filteredProducts.map((prod) => (

//                     <Card className="product-card" key={prod.id}>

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
//                             </div>

//                             <div className="card-footer-content">

//                                 <div className="price-tag">
//                                     <span className="price-label">Price</span>

//                                     <span className="price-value">
//                                         ₹{prod.price}
//                                     </span>
//                                 </div>

//                                 <Button
//                                     className="custom-btn"
//                                     variant="danger"
//                                     onClick={() => handleAddToCart(prod)}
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

    const categories = [
        ...new Set(items.map((product) => product.category))
    ];

    const filteredProducts = selectedCategory === "All"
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

    const handleReset = () => {
        setSelectedCategory("All");
        setShowCategories(false);
    };

    return (
        <div className="home-container">

            <h2 className="section-title">
                Explore Our Products
            </h2>

            {message && (
                <div className="alert alert-success">
                    {message}
                </div>
            )}

            {/* Category Button */}
            <div className="category-section">

                <Button
                    variant="dark"
                    onClick={() => setShowCategories(!showCategories)}
                >
                    Categories
                </Button>

                {selectedCategory !== "All" && (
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
                            onClick={() => setSelectedCategory(category)}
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