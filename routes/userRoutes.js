const express = require('express');
const router = express.Router();

// --- Middleware & Controllers ---
const protect = require('../middleware/Protect'); //This imports your "is logged in?" security guard middleware.
const { authorize } = require('../middleware/authorizeRoles'); // This imports your "has permission?" security guard middleware.
const userController = require('../controllers/userController'); //This imports all the functions related to managing users

// 1. Import ALL needed functions from the role controller
const { 
    getRolesPage, 
    createRole, 
    updateRolePermissions 
} = require('../controllers/roleController');


// --- Apply Middleware ---
// Protect all routes in this file
router.use(protect);


// --- Routes ---
// Dashboard Route
router.get('/dashboard', authorize('dashboard:view'), (req, res) => {
    res.render("admin/dashboard", { 
        pageTitle: 'Dashboard',
        user: req.user 
    });
});

// User Management Routes
router.get('/users', authorize('users:read'), userController.getUsersPage);
router.post('/users', authorize('users:create'), userController.createUser);

// Role Management Routes
router.get('/roles', authorize('roles:read'), getRolesPage);
router.post('/roles', authorize('users:create'), createRole);
router.post('/roles/:id/permissions', authorize('roles:update'), updateRolePermissions);


module.exports = router;