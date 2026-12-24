const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect('mongodb+srv://shrivastavaprashant91:fXxNiRhvllRMrkG9@namastenode.xli1nui.mongodb.net/node-as');
}

module.exports = connectDB;


