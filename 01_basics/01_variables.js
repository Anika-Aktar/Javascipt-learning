const accountId = 122234 //means you cannot change this value.
let accountEmail = "anika@gmail.com"
var accountPassword = "13456"
accountCity = "Dhaka"
let accountState;

///accountId = 2

accountEmail = "nisha@gmail.com"
accountPassword = "45678"
accountCity = "Ctg"

console.log(accountId)
console.log(accountEmail)
//the problem here is we need to write over and over to print the variables so alternative is table


/*
prefer not to use var 
because of issue in block scope and functional scope
*/


console.table([accountId, accountEmail, accountPassword, accountCity,accountState])