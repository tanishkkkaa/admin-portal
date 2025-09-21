// middleware/authorizeRoles.js

exports.authorize = (...permissions) => {
    return (req, res, next) => {
        if (!req.user || !req.user.Role || !req.user.Role.Permissions) {
            return next(new Error('Authentication error: User roles or permissions not found.'));
        }

        const userPermissions = req.user.Role.Permissions.map(p => p.name);

        // --- ADD THESE LOGS ---
        console.log('--- AUTHORIZATION CHECK ---');
        console.log('Required Permissions:', permissions);
        console.log('User Has Permissions:', userPermissions);
        // -----------------------

        const hasPermission = permissions.every(p => userPermissions.includes(p));

        if (!hasPermission) {
            console.log('Authorization FAILED'); // Add this log
            return res.status(403).render('auth/unauthorized', { 
                pageTitle: 'Access Denied',
                user: req.user 
            });
        }
        
        console.log('Authorization SUCCEEDED'); // Add this log
        next();
    };
};