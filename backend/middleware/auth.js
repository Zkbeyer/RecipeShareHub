const User = require("../models/User");

async function verifyUserSession(req, res, next) {
    try {
        const user = await User.findOne({ token: req.cookies['auth'] });

        if (!user) {
            return res.status(401).json({ message: "User is not authenticated" });
        }

        // TODO(alex): once the frontend has begun being developed, have the middleware pass user information along
        // for backend routes

        // Attach user info to the request
        req.user = user;
        next(); // Allow request to continue
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = verifyUserSession;
