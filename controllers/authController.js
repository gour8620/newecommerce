const User = require("../models/User");

const bcrypt = require("bcryptjs");

const generateToken = require("../utils/generateToken");



// REGISTER
const registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;


        // validation
        if (!name || !email || !password) {

            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }


        // check existing user
        const userExists = await User.findOne({ email });

        if (userExists) {

            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }


        // password validation
        if (password.length < 6) {

            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters"
            });
        }


        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);


        // create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });


        // generate token
        const token = generateToken(user._id);


        // response
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};





// LOGIN
const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;


        // validation
        if (!email || !password) {

            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }


        // check user
        const user = await User.findOne({ email });

        if (!user) {

            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }


        // compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {

            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }


        // generate token
        const token = generateToken(user._id);


        // response
        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};





// LOGOUT
const logoutUser = async (req, res) => {

    try {

        res.status(200).json({
            success: true,
            message: "Logout successful"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};





module.exports = {
    registerUser,
    loginUser,
    logoutUser
};