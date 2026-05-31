import Navbar from "./Navbar";

const Layout = ({ children, user, setUser }) => {
  return (
    <div>
      <Navbar user={user} setUser={setUser} />
      <main style={{ padding: "20px" }}>{children}</main>
    </div>
  );
};

export default Layout;