const asyncHandler = require('express-async-handler');
const User = require("../models/user");
const Role = require("../models/roles");

// This function now correctly fetches data and renders the EJS page
const getUsersPage = asyncHandler(async (req, res, next) => {
    const users = await User.findAll({ include: [Role] });
    const roles = await Role.findAll(); // Also fetch roles for the 'create user' form

    res.render('admin/users', {
        pageTitle: 'Manage Users',
        user: req.user, // Pass the logged-in user for the layout
        users: users,
        roles: roles
    });
});

// This function is for creating a new user from the form
const createUser = asyncHandler(async (req, res, next) => {
    const { username, email, password, roleId } = req.body;
    
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
        // You can add flash messages here for a better user experience
        return res.redirect('/admin/users');
    }

    await User.create({ username, email, password, roleId });
    res.redirect('/admin/users');
});


// Export the functions with the correct names
module.exports = {
    getUsersPage,
    createUser
};