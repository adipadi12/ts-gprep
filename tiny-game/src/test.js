"use strict";
function buyItem(item, coins) {
    if (item.purchased)
        return false;
    if (coins < item.price)
        return false;
    item.purchased = true;
    return true;
}
const players = [
    { name: "Alice", score: 120, alive: true },
    { name: "Bob", score: 80, alive: false },
    { name: "Charlie", score: 200, alive: true }
];
function getAlivePlayers(players) {
    const alivePlayers = []; // empty array declared before the loop
    for (let index = 0; index < players.length; index++) {
        if (players[index].alive) {
            alivePlayers.push(players[index]);
        }
    }
    console.log(alivePlayers);
    return alivePlayers;
}
function getHighScorePlayers(players, minimumScore) {
    const scoreAboveMin = [];
    for (let i = 0; i < players.length; i++) {
        if (players[i].score >= minimumScore)
            scoreAboveMin.push(players[i]);
    }
    console.log(scoreAboveMin);
    return scoreAboveMin;
}
function getHighScorePlayers1(players, minimumScore) {
    return players.filter(player => player.score >= minimumScore);
}
const enemies = [
    { name: "Slime", health: 20, boss: false },
    { name: "Dragon", health: 500, boss: true },
    { name: "Goblin", health: 40, boss: false },
    { name: "Demon", health: 300, boss: true }
];
function getBosses(enemies) {
    return enemies.filter(enemy => enemy.boss === true);
}
const shop = [
    { name: "Sword", price: 100, available: true },
    { name: "Potion", price: 25, available: false },
    { name: "Shield", price: 80, available: true }
];
function getAvailableItemNames(items) {
    return items.filter(item => item.available).map(item => item.name);
}
const enemies1 = [
    { id: 1, name: "Slime", health: 20 },
    { id: 2, name: "Goblin", health: 50 },
    { id: 3, name: "Dragon", health: 500 }
];
function findEnemyById(enemies, id) {
    return enemies.find(enemy => enemy.id === id);
}
console.log(findEnemyById(enemies1, 1));
