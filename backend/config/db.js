
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const dns = require('dns');
        dns.setServers(['8.8.8.8', '8.8.4.4']); // Forces Google's Public DNS
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB Connected...');
    } catch (err) {
        console.error(err.message);
        // Exit process with failure
        process.exit(1);
    }
};

module.exports = connectDB;