import { createOrder } from "../services/orderService";
import { useSelector } from "react-redux";

const PlaceOrderPage = () => {
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const shippingAddress = JSON.parse(
    localStorage.getItem("shippingAddress")
  );

  const paymentMethod =
    localStorage.getItem("paymentMethod");

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const placeOrderHandler = async () => {
  try {
    const userInfo = JSON.parse(
      localStorage.getItem("userInfo")
    );

    const orderData = {
      orderItems: cartItems.map((item) => ({
        name: item.name,
        qty: item.qty,
        image: item.image,
        price: item.price,
        product: item._id,
      })),

      shippingAddress,

      paymentMethod,

      totalPrice,
    };

    await createOrder(orderData, userInfo.token);

    alert("Order Placed Successfully 🔥");
  } catch (error) {
    alert("Order Failed ❌");
  }
};

  return (
    <div style={styles.container}>
      <h2>Place Order</h2>

      <div style={styles.section}>
        <h3>Shipping</h3>

        <p>
          {shippingAddress.address},{" "}
          {shippingAddress.city}
        </p>

        <p>
          {shippingAddress.postalCode},{" "}
          {shippingAddress.country}
        </p>
      </div>

      <div style={styles.section}>
        <h3>Payment Method</h3>

        <p>{paymentMethod}</p>
      </div>

      <div style={styles.section}>
        <h3>Order Items</h3>

        {cartItems.map((item) => (
          <div key={item._id} style={styles.item}>
            <p>{item.name}</p>

            <p>
              {item.qty} x ₹{item.price}
            </p>
          </div>
        ))}
      </div>

      <h3>Total: ₹{totalPrice}</h3>

      <button
        style={styles.btn}
        onClick={placeOrderHandler}
      >
        Place Order
      </button>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
  },

  section: {
    marginBottom: "25px",
    padding: "15px",
    background: "#f5f5f5",
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
  },

  btn: {
    padding: "12px 20px",
    background: "green",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
};

export default PlaceOrderPage;