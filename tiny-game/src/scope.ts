function test(): void {
    const score = 100;

    if (score > 50) {
        const message = "High score";
        console.log(message); // ✅
    }

    //console.log(message); // ❌
}

test();

// message becomes out of scope so printed once then reference error

function createCounter() {
    let count = 0;

    return () => {
        count++;
        return count;
    };
}
const counter = createCounter(); // count becomes 0 and returns a function
console.log(counter()); // count becomes 1
console.log(counter()); // 2
console.log(counter()); // 3

// A closure means a function retains access to variables
//  from the lexical environment where that function 
// was created, even after the outer function has finished.
// count survives due to this reason
function createCounter1() {
    let count = 0;

    return function () { // this is same
        count++;
        return count;
    };
}

function createMultiplier(multiplier: number) {
    return (value: number) => value * multiplier;
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5));
console.log(triple(5));
console.log(double(10));