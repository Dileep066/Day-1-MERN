// push() - add element at end
// pop() - remove last element
// shift() - removes first element
// unshift() - adds at beginning
// includes() - check if element exists
// indexOf() - finds index
// reverse() - reverses array
// sort() - sort array
// concat() - merges array
// join() - convert array to string

//Advanced methods
//map() -Transform
//filter() - Filter
//find() - Find first match
//reduce() - Reduce to single value

let arr = [1, 2, 3, 4, 5];

console.log("Original Array:", arr);

arr.push(6);
console.log("After push(6):", arr);

arr.pop();
console.log("After pop():", arr);

arr.shift();
console.log("After shift():", arr);

arr.unshift(1);
console.log("After unshift(1):", arr);

console.log("Includes 3:", arr.includes(3));
console.log("Includes 10:", arr.includes(10));

console.log("Index of 4:", arr.indexOf(4));
console.log("Index of 10:", arr.indexOf(10)); 

arr.reverse();
console.log("After reverse():", arr);

let numbers = [50, 20, 100, 10, 5];
numbers.sort((a, b) => a - b);
console.log("Sorted Array:", numbers);

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = arr1.concat(arr2);
console.log("Merged Array:", merged);

console.log("Joined Array:", arr1.join("-"));

// Advanced Methods

let nums = [1, 2, 3, 4, 5];

let squares = nums.map(num => num * num);
console.log("Squares:", squares);

let even = nums.filter(num => num % 2 === 0);
console.log("Even Numbers:", even);

let firstEven = nums.find(num => num % 2 === 0);
console.log("First Even:", firstEven);

let sum = nums.reduce((total, num) => total + num, 0);
console.log("Sum:", sum);