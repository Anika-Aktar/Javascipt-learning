let score = "33abc"

console.log(typeof score);
console.log(typeof (score));

let valueInNumber = Number(score);
console.log(typeof valueInNumber);
console.log(valueInNumber); //the output has came NaN for 33abc because it is not a number.
//though it gets converted as saying number. it is a backfault of this js case.
//if score = null the it gives 0 and for undefined it gives NaN and for true it gives 1 otherwise NaN.


let isLoggedIn = 1;
let booleanIsLoggedIn = Boolean(isLoggedIn);
console.log(booleanIsLoggedIn);

// 1=> true
//0=>false
//""=>false
//"something"=>true

let someNumber = 33;
let stringNumber = String(someNumber);
console.log(stringNumber)
console.log(typeof stringNumber);