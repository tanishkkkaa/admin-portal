const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Define the function as a local constant
const getLoginPage = (req, res) => {
    res.render("auth/login", {
        pageTitle: "Login"
    });
};

// Define the function as a local constant
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.redirect("/login");
    }

    const user = await User.findOne({ where: { email } });

    if (user && (await bcrypt.compare(password, user.password))) {
        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '1d' }
        );

        res.cookie('jwt', token, {
            httpOnly: true,  //This cookie is for server use only. Do not allow client-side JavaScript 
            // (like document.cookie) to access it.
            secure: process.env.NODE_ENV === 'production',
            maxAge: 24 * 60 * 60 * 1000
        });

        res.status(200).redirect('/admin/dashboard');
    } else {
        res.status(401).redirect("/login");
    }
};

// Define the function as a local constant
const logout = (req, res) => {
    res.cookie('jwt', 'loggedout', {
        expires: new Date(Date.now() + 10 * 1000),
        httpOnly: true
    });
    res.status(200).redirect('/login');
};

// Now, export all the local constants you defined above
module.exports = {
    getLoginPage,
    loginUser,
    logout
};