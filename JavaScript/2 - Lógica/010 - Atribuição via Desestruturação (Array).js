let a = 'A';
let b = 'B';
let c = 'C';

[a, b, c] = [b, c, a]

console.log(a); // Output: B
console.log(b); // Output: C
console.log(c); // Output: A

const nums = [1, 2, 3, 4, 5];
const [n1, n2, ...resto] = nums;

console.log(n1); // 1
console.log(n2); // 2
console.log(resto); // [3, 4, 5]

const seq = [[0, 1, 2], [3, 4, 5], [6, 7, 8]];
const [zero, um, ...ver] = seq;

console.log(zero); // [0, 1, 2]
console.log(um); // [3, 4, 5]
console.log(ver); // [ [6, 7, 8] ]