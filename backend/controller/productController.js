// import Product from "../model/productModel.js";

// export default async function createProduct(req, res) {
//   try {
//     console.log(req.body);
//     const { name, price, description } = req.body;
//     if (!req.file) {
//       return return res.status(400).json({
//         success: false,
//         message: "Upload an image",
//       });
//     }
//     const product = new Product({
//       name,
//       price: Number(price),
//       description: description || "",
//       image: `/uploads/${req.file.filename}`,
//     });
//     const savedProduct = await product.save();
//     return res.status(201).json({
//       success: true,
//       message: "Product created successfully",
//       product: savedProduct,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// }

import Product from "../model/productModel.js";
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../config/cloudinary.js";
import Category from "../model/categoryModel.js";
function createSlug(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function createProduct(req, res) {
  let uploaded = null;
  try {
    const { name, slug, price, discountedPrice, description, category } =
      req.body;

    if (!name || !price || !category) {
      return res.status(422).json({
        success: false,
        message: "Name, price and category are required",
      });
    }
    if (Number(price) <= 0) {
      return res.status(422).json({
        success: false,
        message: "Enter a valid product price",
      });
    }
    if (!req.file) {
      return res.status(422).json({
        success: false,
        message: "Upload an image",
      });
    }

    // Upload image buffer to Cloudinary
    uploaded = await uploadToCloudinary(req.file.buffer);

    const existingCategory = await Category.findById(category);
    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }
    const productSlug = createSlug(slug || name);

    const product = new Product({
      name,
      slug: productSlug,
      price: Number(price),
      discountedPrice: Number(discountedPrice),
      description: description || "",
      image: uploaded.secure_url,
      imagePublicId: uploaded.public_id,
    });
    const savedProduct = await product.save();
    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: savedProduct,
    });
  } catch (error) {
    // If the image was uploaded but saving the product failed, remove the image
    if (uploaded?.public_id) {
      await deleteFromCloudinary(uploaded.public_id).catch(() => {});
    }
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function getAllProducts(req, res) {
  try {
    const products = await Product.find().populate("category");

    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      totalProducts: products.length,
      products: products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id).populate("category");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
