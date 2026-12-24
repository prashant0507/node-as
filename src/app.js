const express = require('express');

const app = express();

// if using try/catch
// app.get("/user", (req, res) => {
//     try {
//         // Logic of DB Call and get the user data
//         throw new Error("error");
//         res.send("user data")
//     } catch(err){
//         res.status(500).send("something wend wrong");
//     }
// });


app.get("/user", (req, res) => {
    // Logic of DB Call and get the user data
    throw new Error("error");
    res.send("user data")
});

app.use("/", (err, req, res, next) => {
    if(err) {
        res.status(500).send("something wend wrong");
    }
})

-
app.listen(3000, () => {
    console.log('server is up');
});
