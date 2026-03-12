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


// -------------------------Operations----------------
let value = 3
let negValue = -value
console.log(negValue)

let str1 = "hello"
let str2 = "Anika"

let str3 = str1 + str2
console.log(str3); //this is easy

//but problem
console.log("1" + 2 );
console.log(1 + "2");
//both gives 12
console.log("1" + 2 + 2);
//gives122
console.log(1 + 2 +"2");
//but this gives 32 so this indicates execution if string first all in string and if last then first thing gets priority but it is not appriciate have brackets to clear confusion.
console.log(3 + 4 * 5 % 3); //mul->add->modulo but it is not standard.


console.log(+true)

// for more https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment