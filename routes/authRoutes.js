const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    registerUser,
    loginUser,
    logoutUser
} = require("../controllers/authController");



// Public Routes
router.post("/register", registerUser);

router.post("/login", loginUser);



// Profile Route
router.get("/profile", authMiddleware, (req, res) => {

    res.status(200).json({
        success: true,
        message: "Profile Accessed",
        user: req.user
    });

});



// Logout Route
router.post("/logout", authMiddleware, logoutUser);



module.exports = router;