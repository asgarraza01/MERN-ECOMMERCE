import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/productService";

const ProductDetailsPage = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getProductById(id);
      setProduct(data);
    };

    fetchProduct();
  }, [id]);

  const submitReviewHandler = async (e) => {
    e.preventDefault();

    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));

      await fetch(`http://localhost:5000/api/products/${product._id}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo.token}`,
        },
        body: JSON.stringify({
          rating,
          comment,
        }),
      });

      alert("Review added ✅");

      setRating(0);
      setComment("");
    } catch (error) {
      alert("Review failed ❌");
    }
  };

  if (!product) return <h2>Loading...</h2>;

  return (
    <div style={styles.container}>
      <img src={product.image} alt={product.name} style={styles.image} />

      <div>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <h3>₹{product.price}</h3>
        <p>Stock: {product.countInStock}</p>
        <div style={styles.qtyContainer}>
          <label>Quantity:</label>

          <select
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            style={styles.select}
          >
            {[...Array(product.countInStock).keys()].map((x) => (
              <option key={x + 1} value={x + 1}>
                {x + 1}
              </option>
            ))}
          </select>
        </div>

        <button
  style={styles.btn}
  onClick={() =>
    alert(`${qty} item(s) added to cart 🔥`)
  }
>
  Add to Cart
</button>
        <hr />

        <h3>Reviews</h3>
        <hr />

        <h3>Write a Review</h3>

        <form onSubmit={submitReviewHandler} style={styles.form}>
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            style={styles.input}
          >
            <option value="">Select Rating</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>

          <textarea
            placeholder="Write comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            style={styles.textarea}
          />

          <button type="submit" style={styles.btn}>
            Submit Review
          </button>
        </form>

        {product.reviews && product.reviews.length === 0 && (
          <p>No reviews yet</p>
        )}

        {product.reviews &&
          product.reviews.map((review, index) => (
            <div key={index} style={styles.review}>
              <strong>{review.name}</strong>

              <p>⭐ {review.rating}</p>

              <p>{review.comment}</p>
            </div>
          ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    gap: "30px",
    marginTop: "30px",
  },
  image: {
    width: "300px",
    borderRadius: "10px",
  },
  btn: {
    padding: "10px 20px",
    background: "green",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  review: {
    borderBottom: "1px solid #ddd",
    padding: "10px 0",
  },
  form: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  input: {
    padding: "10px",
  },

  textarea: {
    padding: "10px",
    minHeight: "80px",
  },
  qtyContainer: {
  margin: "15px 0",
},

select: {
  marginLeft: "10px",
  padding: "5px",
},
};

export default ProductDetailsPage;
