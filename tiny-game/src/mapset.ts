/*
TypeScript             C#

Map<K, V>               Dictionary<K, V>
Set<T>                  HashSet<T>
*/

// ---------------------------------------------------
/*
const scores = new Map<string, number>();

scores.set("Alice", 100);
scores.set("Bob", 200);

console.log(scores.get("Alice")); // 100
console.log(scores.has("Bob"));   // true

console.log(scores.get("Alic") ?? 0); // undefined if 0 is removed
*/
// -------------------------------------------------------------
const collectedItems = new Set<string>();

collectedItems.add("Sword");
collectedItems.add("Potion");
collectedItems.add("Sword");

//console.log(collectedItems.size); // 2

const loot = [
    "Potion",
    "Sword",
    "Potion",
    "Potion",
    "Sword",
    "Shield"
];

function countLoot(items: string[]): Map<string, number> {
    const weapons = new Map<string, number>();
    for (let i = 0; i < items.length; i++) {
        const element = items[i];
    
        const currentCount = weapons.get(element) ?? 0; // finds how many elements of the index currently in the map, defaults to 0 if none are found

        weapons.set(element, currentCount + 1); // sets count of that indexed element as +1
    }
    
    return weapons;
}

//console.log(countLoot(loot));

const playerIds = [
    "p1",
    "p2",
    "p1",
    "p3",
    "p2"
];

function getUniquePlayerIds(ids: string[]): string[] {
    // ?
    const newIds = new Set<string>();
    for (let i = 0; i < ids.length; i++) {
        const element = ids[i];
        newIds.add(element);
    }
    //console.log(newIds);
    return [...newIds]; // copy used to convert set to array
}

console.log(getUniquePlayerIds(playerIds));