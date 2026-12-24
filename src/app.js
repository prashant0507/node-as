const express = require('express');

const app = express();

// Request handler
// app.use((req, res) => {
//     res.send("hello from the server");
// })

// This will only handle the GET call to /user
app.get("/user", (req, res) => {
    console.log(req.query);
    res.send(
        {
            firstname: "prashant",
            "lastname": "shrivastava",
        }
    )
})

app.get("/user/:userID", (req, res) => {
    console.log(req.params);
    res.send(
        {
            firstname: "ajay",
            "lastname": "shrivastava",
        }
    )
})

// This will only handle POST call to /user
app.post("/user", (req, res) => {
    res.send("Data saved")
})

// This will only handle DELETE call to /user
app.delete("/user", (req, res) => {
    res.send("Data Delete")
})

// This will match all the HTTP metho API calls to /test
app.use("/test", (req, res) => {
    res.send("hello from the server 222");
})

app.use("/", (req, res) => {
    res.send("hello from the server 111");
})
-
app.listen(3000, () => {
    console.log('server is up');
});
