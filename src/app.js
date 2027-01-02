const express = require('express');
const connectDB = require("./config/database");
const User = require('./models/user');
const cookieParser = require('cookie-parser');

const redisClient = require("./config/redis");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const app = express();

// to read req.body otherwise it will give undefined
app.use(express.json());
app.use(cookieParser());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/request");
const userRouter = require("./routes/user");

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);

// not awaited: the app starts even if Redis is down, and the client keeps retrying
redisClient.connect().catch((err) => console.log("Redis can not be connected: " + err.message));

connectDB()
.then(async() => {
    console.log('Database connected');
    
    // one-time: make sure the unique index on emailId exists
    // It's solve email duplicate issue - earlier record was saving wth same email id
    await User.syncIndexes();
    
    app.listen(3000, () => {
        console.log('server is up');
    });
})
.catch((err) => {
    console.log("Database can not be connected")
});
