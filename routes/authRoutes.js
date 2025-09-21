const express = require("express");
const router = express.Router();

// Import the correct functions from your controller
const { 
    getLoginPage, 
    loginUser, 
    logout 
} = require("../controllers/authControllers");


// Route to show the login page
router.get("/login", getLoginPage);

// Route to handle the login form submission
router.post("/login", loginUser);

// Route to handle logout
router.get("/logout", logout);


module.exports = router;