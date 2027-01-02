const { createClient } = require("redis");

const redisClient = createClient({
    url: process.env.REDIS_URL || "redis://localhost:6379",
    disableOfflineQueue: true // fail at once when Redis is down, don't hang the request
});

// without this listener a connection error crashes the app
redisClient.on("error", (err) => console.log("Redis error: " + err.message));

module.exports = redisClient;