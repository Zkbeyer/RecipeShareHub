const User = "../models/User";


function verifyUserSession(req, res, next) {
    const user = User.findOne({ token: req.cookies['auth'] });
    
    if (user == null) {
        res.status(401).json({ message: "User is not authenticated" })
        return
    }

    // TODO(alex): once the frontend has begun being developed, have the middleware pass user information along
    // for backend routes
}

module.exports = verifyUserSession 
