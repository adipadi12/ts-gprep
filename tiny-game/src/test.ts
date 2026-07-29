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
console.log(findEnemyById(enemies1, 222)?.name);