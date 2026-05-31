import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import { Link } from "react-router-dom";
const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  
  return (
    <div style={styles.card}>
      <Link to={`/product/${product._id}`} style={styles.linkWrapper}>
        <div style={styles.imageWrapper}>
          <img src={product.image} alt={product.name} style={styles.image} />
        </div>
        <h3>{product.name}</h3>
        <p>₹{product.price}</p>
        <p>
          ⭐ {product.rating} ({product.numReviews} reviews)
        </p>
      </Link>
      <button style={styles.btn} onClick={() =>
  dispatch(addToCart({ ...product, qty: 1 }))
}>

        Add to Cart
      </button>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    width: "220px",
    background: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  linkWrapper: {
    textDecoration: "none",
    color: "inherit",
  },
  imageWrapper: {
    width: "100%",
    height: "180px",
    overflow: "hidden",
    borderRadius: "8px",
    marginBottom: "15px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f8f8f8",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    display: "block",
  },
  btn: {
    marginTop: "10px",
    padding: "10px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default ProductCard;
