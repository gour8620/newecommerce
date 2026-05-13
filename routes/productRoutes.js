const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");



// CREATE PRODUCT
router.post("/", authMiddleware, createProduct);


// GET ALL PRODUCTS
router.get("/", getProducts);


// GET SINGLE PRODUCT
router.get("/:id", getProduct);


// UPDATE PRODUCT
router.put("/:id", authMiddleware, updateProduct);


// DELETE PRODUCT
router.delete("/:id", authMiddleware, deleteProduct);


module.exports = router;