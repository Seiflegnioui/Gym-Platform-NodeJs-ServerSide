const path = require('path');
const fs = require('fs');

module.exports = function(type, location, error, date) {
    const logspath = path.resolve(__dirname, 'logs.log');
    const logEntry = `{type:${type}},{location:${location},{error:${error}},{date:${date}}\n`;

    fs.appendFile(logspath, logEntry, { flag: 'a' }, (err) => {
        if (err) {
            console.error('Error appending to log file:', err);
        }
    });
};
