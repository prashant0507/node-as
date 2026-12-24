const express = require('express');

const app = express();

// Request handler
// app.use((req, res) => {
//     res.send("hello from the server");
// })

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
