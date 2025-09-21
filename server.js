const express = require("express");
const path = require("path");
const cookieParser = require('cookie-parser');
require('dotenv').config();
const app = express();

// --- 1. IMPORT DATABASE & MODELS ---
const { sequelize } = require('./config/db'); // Your db connection
const Role = require('./models/roles');
const Permission = require('./models/permission');
const User = require("./models/user")

// --- 2. DEFINE MODEL ASSOCIATIONS ---
// This is the crucial part that creates the .setPermissions() method
Role.belongsToMany(Permission, { through: 'RolePermissions' });
Permission.belongsToMany(Role, { through: 'RolePermissions' });

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// Set EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

// We should use / for auth routes for simplicity, e.g., /login, /logout
app.use(authRoutes); 
app.use("/admin", userRoutes); // All user/role management will be under /admin

app.get("/", (req, res) => {
  res.redirect("/login");
});

// --- 3. SYNC DB & START SERVER ---
const PORT = process.env.PORT || 3000;

sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`✅ Server is running on http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error('Unable to connect to the database:', err);
});