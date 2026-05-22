const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    addToCart,
    getCart,
    updateCart,
    deleteCart
} = require("../controllers/cartController");


// ADD TO CART
router.post("/", authMiddleware, addToCart);


// GET CART
router.get("/", authMiddleware, getCart);


// UPDATE CART
router.put("/:id", authMiddleware, updateCart);


// DELETE CART
router.delete("/:id", authMiddleware, deleteCart);


module.exports = router;