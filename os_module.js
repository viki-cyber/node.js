const os = require('os');

console.log(`OS Platform: ${os.platform()}`);
console.log(`OS Type: ${os.type()}`);
console.log(`CPU Architecture: ${os.arch()}`);
console.log(`Total Memory: ${os.totalmem() / (1024 * 1024 * 1024)} GB`); // Convert to GB
console.log(`Free Memory: ${os.freemem() / (1024 * 1024 * 1024)} GB`);
console.log(`Hostname: ${os.hostname()}`);
console.log(`Home Directory: ${os.homedir()}`);
console.log(`Uptime: ${os.uptime() / 3600} hours`); // Convert to hours