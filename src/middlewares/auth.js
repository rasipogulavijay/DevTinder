
const adminAuth = (req, res, next) => {
    // Logic of checking if the request is authorized
    const token = "xyz";
    const isAdminAuthorized = token === "xyz";
    if (!isAdminAuthorized) {
        res.status(401).send("Unauthorized request");
    } else {
        next();
    }
};

const userAuth = (req, res, next) => {
    // Logic of checking if the request is authorized
    const token = "asdasd";
    const isAdminAuthorized = token === "xyz";
    if (!isAdminAuthorized) {
        res.status(401).send("Unauthorized request");
    } else {
        next();
    }
};


module.exports = {
    adminAuth,
    userAuth,
}