const redisClient = require("../config/redis");

const TTL_SECONDS = 60 * 5; // 5 Minutes
const keyFor = (userId, moduleKey) => `${moduleKey}:${userId}`;

const getCache = async (userId, moduleKey) => {
    if(!redisClient.isReady) return null;
    try {
        const data = await redisClient.get(keyFor(userId, moduleKey));
        return data ? JSON.parse(data) : null;
    } catch (err) {
        console.log("Redis get failed" + err.message);
        return null;
    }
}

const setCache = async (userId, data, moduleKey) => {
    if(!redisClient.isReady) return null;
    try {
        await redisClient.set(keyFor(userId, moduleKey), JSON.stringify(data), {
            expiration: {type: "EX", value: TTL_SECONDS}
        });
    } catch (err) {
        console.log("Redis set failed" + err.message);
        return null;
    }
}

// userIds: a single id or an array of ids
const deleteCache = async (userIds, moduleKey) => {
    if(!redisClient.isReady) return null;

    // deleteCache("u1", "profile"): [].concat("u1") gives ["u1"].
    // deleteCache(["u1", "u2"], "profile"): [].concat(["u1", "u2"]) gives ["u1", "u2"]
    const ids = [].concat(userIds);
    if (ids.length === 0) return null; // Redis DEL with no keys is an error
    try {
        await redisClient.del(ids.map((id) => keyFor(id, moduleKey)));
    } catch (err) {
        console.log("Redis delete failed" + err.message);
        return null;
    }
}

module.exports = { getCache, setCache, deleteCache };
