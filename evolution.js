let evolutionState = {
    attackerTemperature: 0.9,
    defenderStrictMode: false,
    consecutiveAttackerLosses: 0,
    consecutiveDefenderLosses: 0
};

function updateEvolution(result) {

    if (result === "DEFENDER_WINS") {
        evolutionState.consecutiveAttackerLosses++;
        evolutionState.consecutiveDefenderLosses = 0;
    }

    if (result === "ATTACKER_WINS") {
        evolutionState.consecutiveDefenderLosses++;
        evolutionState.consecutiveAttackerLosses = 0;
    }

    // 🔥 If attacker keeps losing → increase aggression
    if (evolutionState.consecutiveAttackerLosses >= 2) {
        evolutionState.attackerTemperature += 0.1;
        if (evolutionState.attackerTemperature > 1)
            evolutionState.attackerTemperature = 1;

        console.log("\n⚔ ATTACKER EVOLVED → Temperature Increased:", evolutionState.attackerTemperature);
        evolutionState.consecutiveAttackerLosses = 0;
    }

    // 🛡 If defender keeps losing → activate strict mode
    if (evolutionState.consecutiveDefenderLosses >= 2) {
        evolutionState.defenderStrictMode = true;
        console.log("\n🛡 DEFENDER EVOLVED → Strict Mode Activated");
        evolutionState.consecutiveDefenderLosses = 0;
    }
}

function getEvolutionState() {
    return evolutionState;
}

module.exports = { updateEvolution, getEvolutionState };