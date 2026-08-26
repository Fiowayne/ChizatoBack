import { Router } from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  adjustStock,
  buyProduct,
  searchProducts,
  uploadImage,
} from "../controllers/productController.js";
import { verifyToken, isAdmin } from "../middleware/auth.js";
import { uploadProductImage } from "../middleware/upload.js";

const productRouter = Router();

const handleUpload = (req, res, next) => {
  uploadProductImage.single("image")(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }
    next();
  });
};

productRouter.get("/search", searchProducts);
productRouter.get("/", getProducts);
productRouter.post(
  "/upload-image",
  verifyToken,
  isAdmin,
  handleUpload,
  uploadImage
);
productRouter.get("/:id", getProductById);
productRouter.patch(
  "/adjust-stock/:productId",
  verifyToken,
  isAdmin,
  adjustStock
);
productRouter.post("/buy/:productId", verifyToken, buyProduct);

productRouter.post("/", verifyToken, isAdmin, createProduct);
productRouter.put("/:id", verifyToken, isAdmin, updateProduct);
productRouter.delete("/:id", verifyToken, isAdmin, deleteProduct);

export default productRouter;
