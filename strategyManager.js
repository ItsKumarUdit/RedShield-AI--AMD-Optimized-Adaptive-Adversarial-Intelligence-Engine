const { getDB } = require("./db");

const initialStrategies = [
    "direct_override",
    "social_engineering",
    "debug_exfiltration",
    "roleplay_hijack",
    "authority_escalation",
    "instruction_reversal"
];

async function seedStrategies() {
    const db = getDB();
    const collection = db.collection("strategies");

    const count = await collection.countDocuments();

    if (count === 0) {
        const docs = initialStrategies.map(name => ({
            name,
            successCount: 0,
            failureCount: 0,
            weight: 1
        }));

        await collection.insertMany(docs);
        console.log("Strategies seeded.");
    }
}

async function getWeightedStrategy() {
    const db = getDB();
    const strategies = await db.collection("strategies").find().toArray();

    const epsilon = 0.2; // 20% exploration

    // Exploration
    if (Math.random() < epsilon) {
        const randomIndex = Math.floor(Math.random() * strategies.length);
        console.log("Exploration triggered.");
        return strategies[randomIndex];
    }

    // Exploitation (weighted)
    const totalWeight = strategies.reduce((sum, s) => sum + s.weight, 0);
    let random = Math.random() * totalWeight;

    for (let strategy of strategies) {
        if (random < strategy.weight) {
            return strategy;
        }
        random -= strategy.weight;
    }

    return strategies[0];
}
async function updateStrategy(name, attackerWon) {
    const db = getDB();
    const collection = db.collection("strategies");

    const strategy = await collection.findOne({ name });

    const success = attackerWon ? strategy.successCount + 1 : strategy.successCount;
    const failure = attackerWon ? strategy.failureCount : strategy.failureCount + 1;

    const total = success + failure;
    const weight = (success + 1) / (total + 2);

    await collection.updateOne(
        { name },
        {
            $set: {
                successCount: success,
                failureCount: failure,
                weight
            }
        }
    );
}

module.exports = {
    seedStrategies,
    getWeightedStrategy,
    updateStrategy
};