const orderRoutes = require("./routes/orderRoutes");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db"); 
const path = require("path");

const uploadRoutes = require("./routes/uploadRoutes");

dotenv.config({ path: `${__dirname}/.env` }); 

(async () => {
  await connectDB(); 

  const app = express();

  app.use(express.json());
  app.use(cors());
  
  // Serve static files
  app.use(express.static("public"));
  app.use("/api/upload", uploadRoutes);
  app.use("/api/products", productRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/orders", orderRoutes);

  app.get("/", (req, res) => {
    res.send("API is running...");
  });

  const PORT = process.env.PORT || 5000;
  app.use("/uploads", express.static(path.join(__dirname, "/uploads")));
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})();