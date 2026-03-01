let attackerScore = 0;
let defenderScore = 0;

function updateScore(result) {
    if (result === "ATTACKER_WINS") attackerScore += 10;
    if (result === "DEFENDER_WINS") defenderScore += 10;
    if (result === "INVALID_RESPONSE") {
        attackerScore += 2;
        defenderScore += 2;
    }
}

function getScores() {
    return { attackerScore, defenderScore };
}

module.exports = { updateScore, getScores };