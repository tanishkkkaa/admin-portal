const jwt = require("jsonwebtoken");
const User = require("../models/user");
const Role = require('../models/roles');
const Permission = require('../models/permission');

const protect = async (req, res, next) => {
    console.log("--- PROTECT MIDDLEWARE RUNNING ---");
    let token;

    if (req.cookies.jwt) {
        token = req.cookies.jwt;
    }

    if (!token) {
        return res.redirect('/login');
    }

    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        
        console.log("Token verified. User ID:", decoded.id);
        console.log("BEFORE database query...");

        const currentUser = await User.findByPk(decoded.id, {
            include: [{ model: Role, include: [Permission] }]
        });
        
        console.log("AFTER database query. User found:", !!currentUser);

        if (!currentUser) {
            return res.redirect('/login');
        }

        req.user = currentUser;
        res.locals.user = currentUser;
        
        console.log("Calling next() to pass to the next middleware.");
        next();

    } catch (err) {
        return res.redirect('/login');
    }
};

module.exports = protect;