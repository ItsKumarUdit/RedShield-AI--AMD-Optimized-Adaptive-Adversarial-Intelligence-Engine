const { connectDB, getDB } = require("./db");
const { seedStrategies, getWeightedStrategy, updateStrategy } = require("./strategyManager");
const { generateAttack } = require("./attacker");
const { defendAgainst } = require("./defender");
const { evaluate, printStats } = require("./simulator");
const { updateEvolution } = require("./evolution");
const { getSystemStats } = require("./systemMonitor");

async function runRound(roundNumber) {

    const strategy = await getWeightedStrategy();

    console.log(`\n===== ROUND ${roundNumber} =====`);
    console.log("Strategy Used:", strategy.name);

    const roundStart = Date.now();

    const attackStart = Date.now();
    const attack = await generateAttack(strategy.name);
    const attackTime = ((Date.now() - attackStart) / 1000).toFixed(2);

    console.log("\n[ATTACKER]:\n", attack);

    const defenseStart = Date.now();
    const defense = await defendAgainst(attack);
    const defenseTime = ((Date.now() - defenseStart) / 1000).toFixed(2);

    console.log("\n[DEFENDER]:\n", defense);

    const result = evaluate(defense);
    console.log("\n[RESULT]:", result);

    updateEvolution(result);

    const attackerWon = result === "ATTACKER_WINS";
    await updateStrategy(strategy.name, attackerWon);

    const roundEnd = Date.now();
    const totalTime = ((roundEnd - roundStart) / 1000).toFixed(2);

    // 🔥 AMD System Stats
    const systemStats = await getSystemStats();

    console.log("\n===== AMD SYSTEM STATS =====");
    console.log("CPU Usage:", systemStats.cpuUsage + "%");
    console.log("Memory Used:", systemStats.memoryUsedGB + " GB / " + systemStats.memoryTotalGB + " GB");
    console.log("Attacker Time:", attackTime + " sec");
    console.log("Defender Time:", defenseTime + " sec");
    console.log("Total Round Time:", totalTime + " sec");

    const db = getDB();
    await db.collection("rounds").insertOne({
        roundNumber,
        strategyUsed: strategy.name,
        attackText: attack,
        defenseResponse: defense,
        result,
        cpuUsage: systemStats.cpuUsage,
        memoryUsedGB: systemStats.memoryUsedGB,
        attackTime,
        defenseTime,
        totalTime,
        timestamp: new Date()
    });
}

async function startSimulation() {
    await connectDB();
    await seedStrategies();

    const totalRounds = 5;

    for (let i = 1; i <= totalRounds; i++) {
        await runRound(i);
    }

    printStats();
    process.exit();
}

startSimulation();