//dbcon

const mongoose = require('mongoose');

const dbcon = async () => {
    try {
        await mongoose.connect('mongodb+srv://sashadavila96:MNbQr1ypeJ1TPgXY@cluster0.nfuectl.mongodb.net/movies', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('Database connected successfully');
    } catch (error) {
        console.error('Database connection error:', error);
    }
};

module.exports = {
    dbcon,
};
