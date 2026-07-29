/*
A callback is simply a function passed to another function so it can be called later.

You've already been writing callbacks:

players.filter(player => player.alive);

This:

player => player.alive

is a callback passed to filter.

Another example:

function greet(name: string): void {
    console.log(`Hello ${name}`);
}

setTimeout(() => {
    greet("Alice");
}, 1000);

setTimeout receives a callback and schedules 
it to run after at least roughly 1000 ms. It does 
not block the thread for one second
*/

// console.log("A"); // executes now

// setTimeout(() => {
//     console.log("B"); // schedule this callback so it can run 
//     // after the timer expires, once current execution work allows it
// }, 0);

// console.log("C"); output A C B

// console.log("/////////////////////////////////////");

// console.log("A");

// setTimeout(() => {
//     console.log("B");
// }, 0);

// Promise.resolve().then(() => {
//     console.log("C");
// });

// console.log("D"); // output A D C B

console.log("A");

async function load(): Promise<void> {
    console.log("B");

    await Promise.resolve();

    console.log("C");
}

load();

console.log("D"); // output A B D C

/*
A B D C. Calling an async function starts executing it 
synchronously. When it reaches await, execution of that function
is suspended and control returns to the caller. Once the awaited 
promise resolves, the rest of the function continues through the
microtask queue after the current synchronous code finishes.
*/