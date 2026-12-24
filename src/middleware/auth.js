const adminAuth = (req, res, next) => {
    const token = "qwertyuiop";
    const isAdminAuthorized = token == "qwertyuiop";
    if(!isAdminAuthorized) {
        res.status(401).send("unauthorized access")
    } else {
        next();
    }
};

const userAuth = (req, res, next) => {
    const token = "qwertyuiop";
    const isUserAuthorized = token == "qwertyuiop";
    if(!isUserAuthorized) {
        res.status(401).send("unauthorized access")
    } else {
        next();
    }
};

module.exports = {
    adminAuth,
    userAuth
}