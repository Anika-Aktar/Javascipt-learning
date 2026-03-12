//#primitive - call by value

//7 types - string, Number, Boolean, null, undefined, Symbol, BigInt.


const score = 100;

// here the const score object can hold number as well as any datatype like string etc so here we are not defining it so js is a dynamically typed language/
//if typescript is used then it is must to define the datatype as it is good to do it .
//const score:number = 100 -> typescript format.

const scoreValue = 100.3
const isLoggedIn = false
const outSideTemp = null
let userEmail;//asigns undefined.

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

const bigNumber = 544443336666666666n
//Non-primitive - call by reference

// Array, Objects, Functions

const heros = ["Ali(as)", "Hussain(as)", "Hasan(as)"]
let obj = {
    name: "Ahlylbait",
    title: "Moula",
}

const myFunction = function(){
    console.log("Hello World");
    
}

console.log(typeof bigNumber);//gives bigInt
console.log(typeof myFunction);// this is function object and other non-primitive is function returns
