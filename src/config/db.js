const mongoose = require('mongoose');

const initDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/school_db');
        console.log('Connected to DB');
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

module.exports = initDb;
