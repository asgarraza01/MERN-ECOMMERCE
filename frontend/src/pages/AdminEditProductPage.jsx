import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import {
  getProductById,
  updateProduct,
  uploadProductImage,
} from "../services/productService";

const AdminEditProductPage = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [countInStock, setCountInStock] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getProductById(id);

      setName(data.name);
      setPrice(data.price);
      setDescription(data.description);
      setImage(data.image);
      setCountInStock(data.countInStock);
    };

    fetchProduct();
  }, [id]);
  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];

    const formData = new FormData();

    formData.append("image", file);

    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));

      const data = await uploadProductImage(formData, userInfo.token);

      setImage(data);

      alert("Image Uploaded ✅");
    } catch (error) {
      alert("Upload Failed ❌");
    }
  };
  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));

      const updatedProduct = {
        _id: id,
        name,
        price,
        description,
        image,
        countInStock,
      };

      await updateProduct(updatedProduct, userInfo.token);

      alert("Product Updated ✅");

      navigate("/admin/products");
    } catch (error) {
      alert("Update Failed ❌");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Edit Product</h2>

      <form onSubmit={submitHandler} style={styles.form}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          style={styles.input}
        />

        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
          style={styles.input}
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          style={styles.input}
        />

        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Image URL"
          style={styles.input}
        />
        <input type="file" onChange={uploadFileHandler} />
        <input
          type="number"
          value={countInStock}
          onChange={(e) => setCountInStock(e.target.value)}
          placeholder="Stock"
          style={styles.input}
        />

        <button type="submit" style={styles.btn}>
          Update Product
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  input: {
    padding: "10px",
  },

  btn: {
    padding: "10px",
    background: "green",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
};

export default AdminEditProductPage;
