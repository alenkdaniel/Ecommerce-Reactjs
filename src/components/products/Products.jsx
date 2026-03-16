import React, { useEffect, useState } from "react";
import "./Products.css";
import { Link } from "react-router-dom";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3001/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredProducts = products
  .filter((p) => p.isActive !== false)
  .filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )
  .filter((p) =>
    category === "All"
      ? true
      : p.category.toLowerCase() === category.toLowerCase()
  )
  .slice() 
  .sort((a, b) => {
    if (sort === "low") {
      return a.price - b.price; 
    }
    if (sort === "high") {
      return b.price - a.price; 
    }
    return 0; 
  });
  return (
    <div className="product-page">


      <h1 className="heading">Our Products</h1>

     
      <div className="product-layout">

      
        <aside className="filters-sidebar">
          <h3 className="filter-title">Filter Products</h3>

          <div className="filter-group">
            <label>Search</label>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Mobile">Mobile</option>
              <option value="Laptop">Laptop</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Sort By</label>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="">Default</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          <button
            className="reset-btn"
            onClick={() => {
              setSearch("");
              setCategory("All");
              setSort("");
            }}
          >
            Reset Filters
          </button>
        </aside>


        <section className="product-list">
          {filteredProducts.length === 0 ? (
            <p>No products found</p>
          ) : (
            filteredProducts.map((item) => (
              <div className="simple-product-card" key={item.id}>
                <div className="image-wrapper">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="simple-product-body">
                  <h4 className="product-name">{item.name}</h4>

                  <Link
                    to={`/product/${item.id}`}
                    className="view-details-btn"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))
          )}
        </section>

      </div>
    </div>
  );
};

export default Products;
