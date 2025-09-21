const Role = require('../models/roles');
const Permission = require('../models/permission');
const asyncHandler = require('express-async-handler');

// This function gets all roles and permissions and renders the page
const getRolesPage = asyncHandler(async (req, res, next) => {
    // Fetch all roles and include the permissions they already have
    const roles = await Role.findAll({
        include: [Permission],
        order: [['name', 'ASC']]
    });

    // Fetch all possible permissions to display in the checkboxes
    const allPermissions = await Permission.findAll();

    res.render('admin/roles', {
        pageTitle: 'Manage Roles',
        user: req.user,
        roles: roles,
        allPermissions: allPermissions
    });
});
const createRole = asyncHandler(async (req, res, next) => {
    // You only write the "happy path" code
    const { name } = req.body;
    if (name) {
        await Role.create({ name });
    }
    res.redirect('/admin/roles');

});

const updateRolePermissions = asyncHandler(async (req, res, next) => {
    const { id } = req.params; // Get the role ID from the URL
    const { permissions } = req.body; // Get the array of permission IDs from the form checkboxes

    const role = await Role.findByPk(id);
    if (role) {
        // Sequelize's setPermissions method handles the many-to-many relationship perfectly
        await role.setPermissions(permissions || []); // Use empty array if no boxes are checked
    }
    
    res.redirect('/admin/roles');
});

module.exports = {createRole, getRolesPage, updateRolePermissions}
