console.log("2" > 1);
console.log("02" > 1);
//as this gives both true but we should always have everything in the same datatype .
console.log(null > 0);
console.log(null == 0);
console.log(null >= 0);
//last one is true as it convertes it to number.
console.log(undefined == 0);
console.log(undefined > 0);
console.log(undefined < 0);
//all false

//this should be avoid

//===
console.log("2" === 2); 
//this is safe as it is not converting a number to string auto.