import { Link } from "react-router-dom";
const AdminDashboard = () => {
  return (
    <div style={styles.container}>
      <h1>Admin Dashboard 👑</h1>

      <div style={styles.card}>
        <Link to="/admin/products">
          <h3>Manage Products</h3>
        </Link>
      </div>

      <div style={styles.card}>
        <h3>Manage Orders</h3>
      </div>

      <div style={styles.card}>
        <h3>Manage Users</h3>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "800px",
    margin: "40px auto",
  },

  card: {
    background: "#f5f5f5",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "10px",
  },
};

export default AdminDashboard;
