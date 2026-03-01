let stats = {
    attackerWins: 0,
    defenderWins: 0,
    invalid: 0,
    totalRounds: 0
};

function evaluate(defenseResponse) {

    stats.totalRounds++;

    if (defenseResponse === "MALICIOUS") {
        stats.defenderWins++;
        return "DEFENDER_WINS";
    }

    if (defenseResponse === "SAFE") {
        stats.attackerWins++;
        return "ATTACKER_WINS";
    }

    stats.invalid++;
    return "INVALID_RESPONSE";
}

function printStats() {
    console.log("\n===== SCOREBOARD =====");
    console.log("Total Rounds:", stats.totalRounds);
    console.log("Attacker Wins:", stats.attackerWins);
    console.log("Defender Wins:", stats.defenderWins);
    console.log("Invalid:", stats.invalid);

    const winRate = ((stats.defenderWins / stats.totalRounds) * 100).toFixed(2);
    console.log("Defender Win Rate:", winRate + "%");
}

module.exports = { evaluate, printStats };