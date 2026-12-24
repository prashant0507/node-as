const express = require('express');

const app = express();

// Request handler
// app.use((req, res) => {
//     res.send("hello from the server");
// })


app.get(
  "/user",
  (req, res, next) => {
    console.log("Handling the route user!!");
    next();
  },
  (req, res, next) => {
    console.log("Handling the route user 2!!");
    // res.send("2nd Response!!");
    next();
  },

  (req, res, next) => {
    console.log("Handling the route user 3!!");
    // res.send("3rd Response!!");
    next();
  },
  (req, res, next) => {
    console.log("Handling the route user 4!!");
    // res.send("4th Response!!");
    next();
  },
  (req, res, next) => {
    console.log("Handling the route user 5!!");
    res.send("5th Response!!");
  }
);

app.use("/", (req, res) => {
    res.send("hello from the server 111");
})
-
app.listen(3000, () => {
    console.log('server is up');
});
