/*
Async JavaScript — important for this role

This is where JS differs more meaningfully from the C#/Unity world you're used to.

Imagine loading game config from a server:

const config = loadConfig();

A network request takes time. JavaScript can't freeze the browser/game until it finishes.

So asynchronous operations commonly return a Promise.

Conceptually:

Promise<GameConfig>

means:

"I don't have a GameConfig yet, but this represents an operation that should eventually produce one or fail."

Similar idea to C#:

Task<GameConfig>
*/

async function loadScore(): Promise<number> {
    return 100;
}

const score = await loadScore(); // here score becomes number

interface GameConfig {
    difficulty: string;
    startingLives: number;
}

async function loadConfig(): Promise<GameConfig> {
    const response = await fetch("/config.json");

    const config: GameConfig = await response.json();

    if (!response.ok) 
    {
        throw new Error(`HTTP error: ${response.status}`);
    }
    return config;
}

try {
    const response = await fetch("/config.json");

    if (!response.ok) {
        throw new Error("Failed to load config");
    }

    const config = await response.json();

    //return config;
} catch (error) {
    //console.error(error);
}
//-----------------------------------------------
interface PlayerData {
    name: string;
    score: number;
}

async function getPlayerData(): Promise<PlayerData> {
    // return a PlayerData containing:
    // name = "Alice"
    // score = 100
    const playerData: PlayerData = {
        name:"Alice", 
        score:100
    };

    return playerData;
}

async function printPlayerName(): Promise<void> {
    // call getPlayerData()
    const data = await getPlayerData();
    // WAIT for the result
    // print only the player's name
    console.log(data.name);
}

//printPlayerName();

async function fetchPlayer(): Promise<PlayerData> {
    // 1. fetch "/api/player"
    const response = await fetch('/player.json');
    // 2. await response
    if(!response.ok){
        throw new Error("Failed to fetch player");
    }
    const data: PlayerData = await response.json();
    // 3. if response is NOT ok, throw Error("Failed to fetch player")
    
    // 4. await response.json()
    // 5. return the PlayerData
    return data;
}
const player = await fetchPlayer();
console.log(player);

async function displayPlayer(): Promise<void> {
    // try to await fetchPlayer()
    try{
        const response = await fetchPlayer();
        
        console.log(response.name);

    }
    // if successful:
    // console.log(player.name)
    catch(error){
        console.error("Could not load player")
    }
    // if ANY error occurs:
    // 
}