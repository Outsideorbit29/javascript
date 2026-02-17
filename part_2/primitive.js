// Number 
let balance = 1000;

// console.log(typeof balance);

let anotherBalance = new Number(500);

// console.log(anotherBalance);
// console.log(typeof anotherBalance);

// boolean
 let is_active = true;
 let is_really_avtive = new Boolean(false);

//  console.log(typeof is_active);
//  console.log(typeof is_really_avtive);

//  null and string
let first_name;
let last_name = null;
// console.log(first_name);
// console.log(last_name);

// string
let my_string = "hello"
let another_string = 'hola'
let username = `anish`

let old_greet = my_string + " " +  "anish";
// console.log(old_greet);

let new_greet = `hello ${username} ! `; //this is known as string interpolation, it allows us to embed expressions inside a string using the ${} syntax.
console.log(new_greet);

let demo = `value is ${10+20}`
console.log(demo);

// Symbol
let sym1 = Symbol("id");