const accountId = 144553;
let accountEmail = "priyanshu@gmail.com";
var accountPassword = "12345";
let accountState;//undefined value when printed
accountCity= "Pune";

//accountId = 2; // not allowed
accountEmail="hc@hc.com";
accountPassword="223";
console.table([accountEmail,accountPassword,accountCity]);

/* 
we use let instead of var due to the fact of data leaking or in other terms unscoped behaviour of var and also changing values
simply block scope and functional scope
*/