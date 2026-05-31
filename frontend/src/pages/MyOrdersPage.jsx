import { useEffect, useState } from "react";

import { getMyOrders } from "../services/orderService";

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const userInfo = JSON.parse(
          localStorage.getItem("userInfo")
        );

        const data = await getMyOrders(
          userInfo.token
        );

        setOrders(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div style={styles.container}>
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={styles.orderCard}
          >
            <p>
              <strong>Order ID:</strong>{" "}
              {order._id}
            </p>

            <p>
              <strong>Total:</strong> ₹
              {order.totalPrice}
            </p>

            <p>
              <strong>Payment:</strong>{" "}
              {order.paymentMethod}
            </p>

            <p>
              <strong>Paid:</strong>{" "}
              {order.isPaid ? "Yes" : "No"}
            </p>
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
  },

  orderCard: {
    background: "#f5f5f5",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "8px",
  },
};

export default MyOrdersPage;