const mongoose = require('mongoose');
const http = require('http');
const CustumLogger = require('../logs/CustumLogger');
const StartUpDebug = require('debug')('startup');
const config = require('config');
const { parsed } = require('dotenv').config();

const startup = async (app) => {
    try {
        // Connect to MongoDB
        await mongoose.connect(config.get('database'));

        // Create HTTP server
        const server = http.createServer(app);

        // Start the server
        server.listen(parsed.APP_PORT, () => {
            console.log(`App is running on port ${parsed.APP_PORT}`);
        });

        return server;
    } catch (error) {
        StartUpDebug(error);
        CustumLogger('database', 'server.js', error, new Date());
    }
};

module.exports = startup;
