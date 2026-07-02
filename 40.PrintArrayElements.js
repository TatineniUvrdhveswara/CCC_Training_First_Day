// Array Functions Demo

let arr = [1, 2, 3, 4, 5];

console.log("Original Array:", arr);

// push()
arr.push(6);
console.log("push(6):", arr);

// pop()
arr.pop();
console.log("pop():", arr);

// shift()
arr.shift();
console.log("shift():", arr);

// unshift()
arr.unshift(1);
console.log("unshift(1):", arr);

// includes()
console.log("includes(3):", arr.includes(3));
console.log("includes(10):", arr.includes(10));

// indexOf()
console.log("indexOf(4):", arr.indexOf(4));
console.log("indexOf(10):", arr.indexOf(10));

// reverse()
let reversed = [...arr].reverse();
console.log("reverse():", reversed);

// sort()
let nums = [5, 2, 8, 1, 9];
console.log("Before sort:", nums);
nums.sort((a, b) => a - b);
console.log("Ascending sort:", nums);

nums.sort((a, b) => b - a);
console.log("Descending sort:", nums);

// concat()
let arr2 = [6, 7, 8];
let merged = arr.concat(arr2);
console.log("concat():", merged);

// join()
console.log("join('-'):", arr.join("-"));

// map()
let doubled = arr.map(num => num * 2);
console.log("map(x=>x*2):", doubled);

// filter()
let evenNumbers = arr.filter(num => num % 2 === 0);
console.log("filter(even):", evenNumbers);

// find()
let firstGreaterThan3 = arr.find(num => num > 3);
console.log("find(num>3):", firstGreaterThan3);

// reduce()
let sum = arr.reduce((acc, curr) => acc + curr, 0);
console.log("reduce(sum):", sum);