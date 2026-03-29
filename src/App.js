import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <Header />
      <div className="hero">
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>Browse our collection of products with advanced filters and search functionality.</p>
      </div>
      <div className="container">
        <Filters />
        <ProductGrid products={products} />
      </div>
      <Footer />
    </div>
  );
}

export default App;