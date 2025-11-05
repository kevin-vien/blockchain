const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection (optional)
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/dmarket";

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const productSchema = new mongoose.Schema({
  productId: Number,
  name: String,
  description: String,
  imageUrl: String,
  seller: String,
  price: String,
  createdAt: { type: Date, default: Date.now },
});

const Product = mongoose.model("Product", productSchema);

// API: Lưu metadata sản phẩm
app.post("/api/products", async (req, res) => {
  try {
    const { productId, name, description, imageUrl, seller, price } = req.body;
    const product = new Product({
      productId,
      name,
      description,
      imageUrl,
      seller,
      price,
    });
    await product.save();
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// API: Lấy tất cả sản phẩm
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// API: Lấy sản phẩm theo ID
app.get("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findOne({ productId: req.params.id });
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
});


