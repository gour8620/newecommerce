const Cart = require("../models/Cart");


// ADD TO CART
const addToCart = async (req, res) => {

    try {

        const { product, quantity } = req.body;

        const cartItem = await Cart.create({
            user: req.user.id,
            product,
            quantity
        });

        res.status(201).json({
            success: true,
            cartItem
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




// GET USER CART
const getCart = async (req, res) => {

    try {

        const cartItems = await Cart.find({
            user: req.user.id
        }).populate("product");

        res.status(200).json({
            success: true,
            cartItems
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




// UPDATE CART ITEM
const updateCart = async (req, res) => {

    try {

        const cartItem = await Cart.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            success: true,
            cartItem
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




// DELETE CART ITEM
const deleteCart = async (req, res) => {

    try {

        await Cart.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Item removed from cart"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    addToCart,
    getCart,
    updateCart,
    deleteCart
};