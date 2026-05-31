import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { logoutUser } from "../services/userService";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ user, setUser }) => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    if (showUserMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showUserMenu]);


  const logoutHandler = async () => {
    try {
      await logoutUser();
      localStorage.removeItem("userInfo");
      setUser(null);
      setShowUserMenu(false);
      alert("Logged out successfully ✅");
      window.location.href = "/";
    } catch (error) {
      alert("Logout failed ❌");
    }
  };

  const toggleUserMenu = () => {
    setShowUserMenu((prev) => !prev);
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (keyword.trim()) {
      navigate(`/?search=${keyword}`);
    } else {
      navigate("/");
    }
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>MERN Shop</h2>
      <form onSubmit={submitHandler}>
        {" "}
        <input
          type="text"
          placeholder="Search products..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={styles.input}
        />{" "}
      </form>

      <div>
        <Link to="/" style={styles.link}>
          Home
        </Link>
        <Link to="/cart" style={styles.link}>
          Cart ({cartCount})
        </Link>

        {user ? (
          <>
            {user && user.isAdmin && (
              <Link to="/admin" style={styles.link}>
                Admin
              </Link>
            )}
            <Link to="/myorders" style={styles.link}>
              My Orders
            </Link>
            <div style={styles.userMenuWrapper} ref={userMenuRef}>
              <button
                type="button"
                style={styles.userIconButton}
                onClick={toggleUserMenu}
                title="User menu"
              >
                👤
              </button>
              {showUserMenu && (
                <div style={styles.dropdown}>
                  <div style={styles.dropdownItem}>{user.name}</div>
                  <button style={styles.logoutButton} onClick={logoutHandler}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>
              Login
            </Link>
            <Link to="/register" style={styles.link}>
              Register
            </Link>
            <button
              type="button"
              style={styles.userIconButton}
              onClick={() => navigate("/login")}
              title="Login"
            >
              👤
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    background: "#222",
    color: "#fff",
    alignItems: "center",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "bold",
  },
  link: {
    marginLeft: "20px",
    cursor: "pointer",
    color: "#fff",
    fontSize: "16px",
  },
  iconLink: {
    marginLeft: "20px",
    cursor: "pointer",
    color: "#fff",
    fontSize: "18px",
    textDecoration: "none",
  },
  userMenuWrapper: {
    position: "relative",
    display: "inline-block",
    marginLeft: "20px",
  },
  userIconButton: {
    background: "transparent",
    border: "none",
    color: "#fff",
    fontSize: "20px",
    cursor: "pointer",
  },
  dropdown: {
    position: "absolute",
    top: "35px",
    right: "0",
    background: "#333",
    border: "1px solid #555",
    borderRadius: "6px",
    padding: "10px",
    minWidth: "150px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
    zIndex: 10,
  },
  dropdownItem: {
    color: "#fff",
    padding: "8px 10px",
    borderBottom: "1px solid #444",
    fontSize: "14px",
  },
  logoutButton: {
    marginTop: "10px",
    width: "100%",
    padding: "8px 10px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    background: "#ff4d4d",
    color: "#fff",
    fontWeight: "bold",
  },
  input: {
    padding: "8px",
    borderRadius: "5px",
    border: "none",
  },
};

export default Navbar;
