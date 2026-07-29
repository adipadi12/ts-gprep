interface Item{
  name:string; 
  price:number; 
  purchased:boolean; 
  description?: string; // question mark denotes optional
}

function buyItem(item: Item, coins:number): boolean{ // this is how you define return type of function in typescript
  if(item.purchased) 
    return false;

  if(coins < item.price)
    return false;

  item.purchased = true;
  return true;
}
//----------------------------------------------------------
interface Player {
    name: string;
    score: number;
    alive: boolean;
}

const players: Player[] = [
    { name: "Alice", score: 120, alive: true },
    { name: "Bob", score: 80, alive: false },
    { name: "Charlie", score: 200, alive: true }
];

function getAlivePlayers(players: Player[]): Player[]{
    const alivePlayers: Player[] = []; // empty array declared before the loop
    for (let index = 0; index < players.length; index++) {
        if(players[index].alive){
            alivePlayers.push(players[index]);
        }
    }
    console.log(alivePlayers);

    return alivePlayers;
}

function getHighScorePlayers(
    players: Player[],
    minimumScore: number
): Player[]{
    const scoreAboveMin: Player[] = [];
    for (let i = 0; i < players.length; i++) {
        if(players[i].score >= minimumScore)
            scoreAboveMin.push(players[i]);
    }
    console.log(scoreAboveMin);
    return scoreAboveMin;
}

function getHighScorePlayers1(
    players: Player[],
    minimumScore: number
): Player[]{
    return players.filter(player => player.score >= minimumScore);
}
//---------------------------------------------------
interface Enemy {
    name: string;
    health: number;
    boss: boolean;
}

const enemies: Enemy[] = [
    { name: "Slime", health: 20, boss: false },
    { name: "Dragon", health: 500, boss: true },
    { name: "Goblin", health: 40, boss: false },
    { name: "Demon", health: 300, boss: true }
];

function getBosses(enemies: Enemy[]): Enemy[] {
    return enemies.filter(enemy => enemy.boss === true);
}
//----------------------------------
interface ShopItem {
    name: string;
    price: number;
    available: boolean;
}

const shop: ShopItem[] = [
    { name: "Sword", price: 100, available: true },
    { name: "Potion", price: 25, available: false },
    { name: "Shield", price: 80, available: true }
];

function getAvailableItemNames(items: ShopItem[]): string[] {
    return items.filter(item => item.available).map(item => item.name);
}
//--------------------------------------
interface Enemy1 {
    id: number;
    name: string;
    health: number;
}

const enemies1: Enemy1[] = [
    { id: 1, name: "Slime", health: 20 },
    { id: 2, name: "Goblin", health: 50 },
    { id: 3, name: "Dragon", health: 500 }
];

function findEnemyById(
    enemies: Enemy1[],
    id: number
): Enemy1 | undefined {
    return enemies.find(enemy => enemy.id === id);
}

//-------------------------------------- EXPLICIT TYPE NARROWING -------------------------
// const enemy = findEnemyById(enemies1, 1);
// if(enemy){
//     console.log(enemy.name);
// }
//----------------------------------------------------------------------------------------

interface Players {
    id: number;
    name: string;
    score: number;
    alive: boolean;
}

const players1: Players[] = [
    { id: 1, name: "Alice", score: 100, alive: true },
    { id: 2, name: "Bob", score: 250, alive: false },
    { id: 3, name: "Charlie", score: 175, alive: true },
    { id: 4, name: "Dave", score: 50, alive: true }
];

function getQualifiedplayerName(
    players1: Players[],
    minimumScore: number
): string[] {
    return players1.filter(player => player.alive
    && player.score >= minimumScore)
    .map(player => player.name);
}

interface LevelEnemy {
    health: number;
    boss: boolean;
}
const enemy2: LevelEnemy[]=[
    {health: 100, boss: true},
    {health: 120, boss: false}
];

function hasLivingBoss(enemies: LevelEnemy[]): boolean {
    // true if AT LEAST ONE boss has health > 0
    return enemies.some(enemy => enemy.boss && enemy.health > 0);
}

function areAllEnemiesDead(enemies: LevelEnemy[]): boolean {
    // true if EVERY enemy has health <= 0
    return enemies.every(enemy => enemy.health <= 0);
}

interface Purchase {
    item: string;
    price: number;
    quantity: number;
}

const purchases: Purchase[] = [
    { item: "Potion", price: 25, quantity: 2 },
    { item: "Sword", price: 100, quantity: 1 },
    { item: "Arrow", price: 5, quantity: 10 }
];

//console.log(findEnemyById(enemies1, 222)?.name ?? "Unknown");
//console.log(getQualifiedplayerName(players1, 100));
// console.log(hasLivingBoss(enemy2));
// console.log(areAllEnemiesDead(enemy2));

function calculateTotal(purchases: Purchase[]): number{
    const total = purchases.reduce((total, purchase) => 
        total + purchase.price * purchase.quantity,
        0 // total initialized to 0
    );
    return total;
}

//console.log(calculateTotal(purchases)); // gives total 200 as reduce aggregates all the shit in an array

interface GameState {
    score: number;
    lives: number;
    level: number;
}

const state: GameState = {
    score: 100,
    lives: 3,
    level: 1
};

function addScore(
    state: GameState,
    amount: number
): GameState {
    // ?
    const newState = {
        ...state, // spread syntax copies properties
        score: state.score + amount
    };
    return newState;
}


//console.log(state.score);    // 100
//console.log(addScore(state, 50).score);

/*
type vs interface

For interview purposes:

interface Player {
    health: number;
    score: number;
}

and:

type Player = {
    health: number;
    score: number;
};

can often accomplish the same thing.

But type can directly represent things like:

type ID = string | number;

type GameState = "menu" | "playing" | "paused";

A reasonable interview answer is:

Interfaces are particularly natural for object shapes and
can be extended/merged; type aliases are more general 
and can represent unions, primitives, tuples, intersections,
and object types. For ordinary object models either may work,
and consistency with the codebase matters.
*/

type GameStatus = "menu" | "playing" | "paused" | "gameover";

function canPlayerMove(status: GameStatus): boolean{
    if (status === "playing"){
        return true;
    }
    return false;
}

// console.log(canPlayerMove("playing")); // true
// console.log(canPlayerMove("paused"));  // false
// console.log(canPlayerMove("banana"));

type PlayerID = string | number;

function formatPlayerID(id: PlayerID): string {
    // ?
    if(typeof id === "string"){
        return id.toUpperCase();
    }
    return `ID-${id.toString()}`;
}

console.log(formatPlayerID('abc'));
console.log(formatPlayerID(1234));