import { useNavigate } from "react-router-dom";
import { useState } from "react";

const PaymentPage = () => {
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const navigate = useNavigate();
  const submitHandler = (e) => {
    navigate("/placeorder");
    e.preventDefault();

    localStorage.setItem("paymentMethod", paymentMethod);

    alert("Payment Method Saved ✅");
  };

  return (
    <div style={styles.container}>
      <h2>Select Payment Method</h2>

      <form onSubmit={submitHandler} style={styles.form}>
        <label>
          <input
            type="radio"
            value="Cash on Delivery"
            checked={paymentMethod === "Cash on Delivery"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Cash on Delivery
        </label>

        <label>
          <input
            type="radio"
            value="UPI"
            checked={paymentMethod === "UPI"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          UPI
        </label>

        <label>
          <input
            type="radio"
            value="Card"
            checked={paymentMethod === "Card"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Card
        </label>

        <button type="submit" style={styles.btn}>
          Continue
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  btn: {
    padding: "10px",
    background: "green",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
};

export default PaymentPage;
