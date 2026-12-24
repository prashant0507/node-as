const express = require('express');

const app = express();
const { adminAuth, userAuth } = require("./middleware/auth")

// Handle auth Middleware for all GET, POST, DELTE
// Will work only for /admin path not for other path like /user
app.use("/admin", adminAuth);

app.get("/admin/all", (req, res) => {
    res.send("All data get");
})

app.delete("/admin/user", (req, res) => {
    res.send("delete");
})

// This is also fine for specific route
app.get("/user/all", userAuth, (req, res) => {
    res.send("All data get");
})

// Here auth is not required
app.get("/user/login", (req, res) => {
    res.send("All data get");
})

-
app.listen(3000, () => {
    console.log('server is up');
});
