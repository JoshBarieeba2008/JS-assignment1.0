const math = require("./commonMath");

let [a,b] = [2,8];

console.log("The sum of a and b is "+math.add(a,b));
console.log("The subtraction of b from a is "+math.subtract(a,b));
console.log("The product of a and b is "+math.product(a,b));
console.log("The division of b and a is "+math.divide(a,b));