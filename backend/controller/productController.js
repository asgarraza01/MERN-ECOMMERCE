const Product = require("../models/productModels");
const data = require("../data/products");

module.exports.seedProducts = async (req, res) => {
  try {
    await Product.deleteMany();
    const createdProducts = await Product.insertMany(data);
    res.json(createdProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};