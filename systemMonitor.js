const si = require("systeminformation");

async function getSystemStats() {

    const cpuLoad = await si.currentLoad();
    const mem = await si.mem();

    return {
        cpuUsage: cpuLoad.currentLoad.toFixed(2),
        memoryUsedGB: (mem.used / 1024 / 1024 / 1024).toFixed(2),
        memoryTotalGB: (mem.total / 1024 / 1024 / 1024).toFixed(2)
    };
}

module.exports = { getSystemStats };