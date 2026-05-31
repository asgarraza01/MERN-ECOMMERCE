import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  getAdminProducts,
  deleteProduct,
  createProduct,
  seedProducts,
} from "../services/productService";

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));

      const data = await getAdminProducts(userInfo.token);

      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const createHandler = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));

      await createProduct(userInfo.token);

      alert("Product Created ✅");

      fetchProducts();
    } catch (error) {
      alert("Create Failed ❌");
    }
  };

  const seedHandler = async () => {
    try {
      await seedProducts();

      alert("Products restored ✅");

      fetchProducts();
    } catch (error) {
      alert("Restore failed ❌");
    }
  };

  const deleteHandler = async (id) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));

      await deleteProduct(id, userInfo.token);

      alert("Product Deleted ✅");

      fetchProducts();
    } catch (error) {
      alert("Delete Failed ❌");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Admin Products</h2>
      <div style={styles.actionRow}>
        <button style={styles.createBtn} onClick={createHandler}>
          Create Product
        </button>
        <button style={styles.seedBtn} onClick={seedHandler}>
          Restore Products
        </button>
      </div>
      {products.map((product) => (
        <div key={product._id} style={styles.card}>
          <h3>{product.name}</h3>

          <p>₹{product.price}</p>

          <button style={styles.btn} onClick={() => deleteHandler(product._id)}>
            <Link to={`/admin/product/${product._id}/edit`}>
              <button style={styles.editBtn}>Edit</button>
            </Link>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
  },

  card: {
    background: "#f5f5f5",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "8px",
  },

  btn: {
    padding: "8px 12px",
    background: "red",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  actionRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  createBtn: {
    padding: "10px 15px",
    background: "green",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  seedBtn: {
    padding: "10px 15px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  editBtn: {
  padding: "8px 12px",
  background: "orange",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  marginRight: "10px",
},
};

export default AdminProductsPage;
