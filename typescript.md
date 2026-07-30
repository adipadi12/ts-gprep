"map() is used when I want to transform every element of an array and return a new array. forEach() is used when I want to perform side effects like logging, updating the UI, or calling an API without creating a new array. If I need the transformed result, I use map(). If I'm simply iterating over elements, I use forEach()."

console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");

"JavaScript is single-threaded, so synchronous code executes first on the call stack. That's why console.log('A') and console.log('D') run immediately.

When setTimeout() is called, the callback is handed off to the browser's Web APIs. After the timer expires (0 ms is the minimum delay, not an execution guarantee), the callback is placed into the task queue (macrotask queue).

The Promise.then() callback is placed into the microtask queue immediately after the current synchronous code finishes.

Once the call stack becomes empty, the event loop first processes all microtasks, so C is printed. Only after the microtask queue is empty does it process the next macrotask, which prints B."