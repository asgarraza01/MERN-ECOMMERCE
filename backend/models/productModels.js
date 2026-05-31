const mongoose = require("mongoose");
const reviewSchema = mongoose.Schema(
  {
    name: { type: String, required: true },

    rating: { type: Number, required: true },

    comment: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);
const productSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    countInStock: { type: Number, required: true },
    reviews: [reviewSchema],
    rating: {
    type: Number,
    required: true,
    default: 0,
},
numReviews: {
  type: Number,
  required: true,
  default: 0,
},
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;