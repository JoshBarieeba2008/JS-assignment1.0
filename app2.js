import {add, subtract, divide, product} from "./EsMaths.mjs";

let [a,b] = [2,8];

console.log("The sum of a and b is "+add(a,b));
console.log("The subtraction of b from a is "+subtract(a,b));
console.log("The product of a and b is "+product(a,b));
console.log("The division of b and a is "+divide(a,b));