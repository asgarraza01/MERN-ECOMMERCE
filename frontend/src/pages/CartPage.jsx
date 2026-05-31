import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/slices/cartSlice";

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart.cartItems);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  return (
    <div>
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item._id} style={styles.item}>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <p>Qty: {item.qty}</p>

              <button onClick={() => dispatch(removeFromCart(item._id))}>
                Remove
              </button>
            </div>
          ))}

          {/* 🔥 TOTAL SECTION */}
          <h3>Total: ₹{totalPrice}</h3>

          <button style={styles.checkout} onClick={() => navigate("/shipping")}>
            Checkout
          </button>
        </>
      )}
    </div>
  );
};

const styles = {
  item: {
    borderBottom: "1px solid #ddd",
    padding: "10px",
  },
  checkout: {
    marginTop: "20px",
    padding: "10px 20px",
    background: "green",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
};

export default CartPage;
