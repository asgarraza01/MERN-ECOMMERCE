import { useNavigate } from "react-router-dom";
import { useState } from "react";

const ShippingPage = () => {
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const navigate = useNavigate();

  const submitHandler = (e) => {
    navigate("/payment");
    e.preventDefault();

    const shippingData = {
      address,
      city,
      postalCode,
      country,
    };

    localStorage.setItem("shippingAddress", JSON.stringify(shippingData));

    alert("Shipping Address Saved ✅");
  };

  return (
    <div style={styles.container}>
      <h2>Shipping Address</h2>

      <form onSubmit={submitHandler} style={styles.form}>
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Postal Code"
          value={postalCode}
          onChange={(e) => setPostalCode(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          style={styles.input}
        />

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

export default ShippingPage;
