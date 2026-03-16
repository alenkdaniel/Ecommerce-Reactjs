import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ManageProducts.css";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [form, setForm] = useState({
    id: null,
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  const [isEditing, setIsEditing] = useState(false);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:3001/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setIsEditing(false);
    setForm({
      id: null,
      name: "",
      price: "",
      category: "",
      image: "",
      description: "",
    });
  };

  const handleAddProduct = async () => {
    if (!form.name || !form.price || !form.category) {
      alert("Name, Price and Category are required");
      return;
    }

    const duplicate = products.find(
      (p) => p.name.toLowerCase() === form.name.toLowerCase(),
    );

    if (duplicate) {
      alert("Product already exists");
      return;
    }

    await axios.post("http://localhost:3001/products", {
      ...form,
      price: Number(form.price),
      isActive: true,
    });

    alert("Product added successfully");
    resetForm();
    fetchProducts();
  };

  const editProduct = (product) => {
    setIsEditing(true);
    setForm(product);
  };

  const handleUpdateProduct = async () => {
    const duplicate = products.find(
      (p) =>
        p.name.toLowerCase() === form.name.toLowerCase() && p.id !== form.id,
    );

    if (duplicate) {
      alert("Another product with the same name exists");
      return;
    }

    await axios.put(`http://localhost:3001/products/${form.id}`, {
      ...form,
      price: Number(form.price),
    });

    alert("Product updated successfully");
    resetForm();
    fetchProducts();
  };

  const deactivateProduct = async (id) => {
    await axios.patch(`http://localhost:3001/products/${id}`, {
      isActive: false,
    });

    alert("Product deactivated");
    fetchProducts();
  };

  const reactivateProduct = async (id) => {
    await axios.patch(`http://localhost:3001/products/${id}`, {
      isActive: true,
    });

    alert("Product reactivated");
    fetchProducts();
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = search
      ? p.name.toLowerCase().includes(search.toLowerCase())
      : true;

    const matchesCategory =
      categoryFilter === "All"
        ? true
        : p.category.toLowerCase() === categoryFilter.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="admin-products-container">
      <h2>Product Management</h2>

      <div className="product-form">
        <h3>{isEditing ? "Edit Product" : "Add Product"}</h3>

        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />
        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
        />
        <input
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        {!isEditing ? (
          <button onClick={handleAddProduct}>Add Product</button>
        ) : (
          <>
            <button onClick={handleUpdateProduct}>Update</button>
            <button className="secondary" onClick={resetForm}>
              Cancel
            </button>
          </>
        )}
      </div>

      <div className="admin-filters">
        <input
          placeholder="Search by product name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          {[...new Set(products.map((p) => p.category))].map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="products-list">
        {filteredProducts.map((p) => {
          const isActive = p.isActive !== false;

          return (
            <div key={p.id} className="admin-product-card">
              <img src={p.image} alt={p.name} />

              <div className="product-info">
                <h4>{p.name}</h4>
                <p>₹ {p.price}</p>
                <p>{p.category}</p>
                <span className={isActive ? "active" : "inactive"}>
                  {isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <div className="product-actions">
                <button onClick={() => editProduct(p)}>Edit</button>

                {isActive ? (
                  <button
                    className="danger"
                    onClick={() => deactivateProduct(p.id)}
                  >
                    Deactivate
                  </button>
                ) : (
                  <button
                    className="success"
                    onClick={() => reactivateProduct(p.id)}
                  >
                    Reactivate
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ManageProducts;
