import { v2 as cloudinary } from "cloudinary";
import Product from "../models/Product.js";

// Add Product : /api/product/add
export const addProduct = async (req, res) => {
  try {
    const productData = JSON.parse(req.body.productData || "{}");
    const images = Array.isArray(req.files) ? req.files : [];

    if (!images.length) {
      return res
        .status(400)
        .json({ success: false, message: "at least one image is required" });
    }

    let imagesUrl = await Promise.all(
      images.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return result.secure_url;
      }),
    );

    await Product.create({
      ...productData,
      price: Number(productData.price),
      offerPrice: Number(productData.offerPrice),
      description: Array.isArray(productData.description)
        ? productData.description
        : [],
      image: imagesUrl,
    });
    return res.json({ success: true, message: "product added" });
  } catch (err) {
    console.log(err.message);
    res.json({ success: false, message: err.message });
  }
};

// Get Product : /api/product/list
export const ProductList = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json({ success: true, products });
  } catch (err) {
    console.log(err.message);
    res.json({ success: false, message: err.message });
  }
};

// Get Product by Id : /api/product/id
export const ProductById = async (req, res) => {
  try {
    const id = req.query.id || req.body.id;
    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "product id is required" });
    }
    const product = await Product.findById(id);
    res.json({ success: true, product });
  } catch (err) {
    console.log(err.message);
    res.json({ success: false, message: err.message });
  }
};

// Change Product inStock : /api/product/stock
export const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body;
    await Product.findByIdAndUpdate(id, { inStock });
    res.json({ success: true, message: "stock updated" });
  } catch (err) {
    console.log(err.message);
    res.json({ success: false, message: err.message });
  }
};
