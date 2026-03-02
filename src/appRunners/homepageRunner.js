console.log("hi");

import { HashMap } from "../Data/appData.js";

/* FIRST TEST BLOCK
console.log("=== TESTING HASH MAP GROWTH ===");

// Create new map
const map = new HashMap();
console.log("Initial capacity:", map.capacity); // Should be 16

// Let's add items until growth triggers
// With loadFactor 0.75 and capacity 16, growth happens after 12 items (16 * 0.75 = 12)

const testData = [
    ["apple", "fruit1"],
    ["banana", "fruit2"], 
    ["cherry", "fruit3"],
    ["date", "fruit4"],
    ["elderberry", "fruit5"],
    ["fig", "fruit6"],
    ["grape", "fruit7"],
    ["honeydew", "fruit8"],
    ["kiwi", "fruit9"],
    ["lemon", "fruit10"],
    ["mango", "fruit11"],
    ["nectarine", "fruit12"], // 12th item - growth should trigger HERE
    ["orange", "fruit13"],     // This one goes into new larger array
    ["papaya", "fruit14"],
    [">", "sapa"],
];

// Add items one by one and watch
for (let i = 0; i < testData.length; i++) {
    const [key, value] = testData[i];
    map.set(key, value);
}

// Final check
console.log("\n=== FINAL STATE ===");
console.log("Final capacity:", map.capacity);
console.log("All non-null buckets:", map.arr.filter(node => node !== null).length);

console.log(map.getAllNodes())

console.log(map.get("papaya"))

console.log(map.has("papaya"))

console.log(map.has(">"))

console.log(map.has("sjsb"))
*/


//SECOND TEST BLOCK
const test = new HashMap() // or HashMap() if using a factory

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')

test.set('moon', 'silver')

console.log(test.capacity)
console.log(test.updateMapStatus())
console.log(test.keys())
console.log(test.values())
console.log(test.entries())
