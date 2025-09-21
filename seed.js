const { sequelize } = require('./config/db'); // Adjust path if needed
const User = require('./models/user');
const Role = require('./models/roles');
const Permission = require('./models/permission'); // Or './models/permission'

// --- DEFINE THE RELATIONSHIP HERE ---
// This tells Sequelize to create the special methods like .setPermissions()
Role.belongsToMany(Permission, { through: 'RolePermissions' });
Permission.belongsToMany(Role, { through: 'RolePermissions' });


const seedDatabase = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('Database synced!');

    // 1. Create Permissions
    const permissions = await Permission.bulkCreate([
      { name: 'users:read', description: 'Read user data' },
      { name: 'users:create', description: 'Create new users' },
      { name: 'roles:read', description: 'Read role data' },
      { name: 'roles:update', description: 'Update role permissions' },
      { name: 'dashboard:view', description: 'View the main dashboard' },
    ]);
    console.log('Permissions created!');

    // 2. Create Roles
    const adminRole = await Role.create({ name: 'Admin', description: 'Full access' });
    const employeeRole = await Role.create({ name: 'Employee', description: 'Limited access' });
    console.log('Roles created!');

    // 3. Assign Permissions to Roles (This will now work)
    await adminRole.setPermissions(permissions); 
    const viewDashboardPermission = permissions.find(p => p.name === 'dashboard:view');
    await employeeRole.setPermissions([viewDashboardPermission]); 
    console.log('Permissions assigned to roles!');

    // 4. Create the first Admin User
    await User.create({
      username: 'Tanishka',
      email: 'Tanishka@gmail.com',
      password: 'Tanishka@123', 
      roleId: adminRole.id,
    });
    console.log('Admin user created!');

    console.log('✅ Seeding complete!');
  } catch (error) {
    console.error('Failed to seed database:', error);
  } finally {
    await sequelize.close();
  }
};

seedDatabase();