//  The shortcut to use comment is "Ctrl + /" in java script.
//  Data types in JavaScript
/* This is a multi-line comment in JavaScript. 
   It can span multiple lines and is often used for longer explanations or documentation.
*/

/*
 Data types in JavaScript include:
1. Primitive Data Types:
   - String: Represents textual data. Example: "Hello, World!"
   - Number: Represents both integer and floating-point numbers. Example: 42, 3.14 
   - BigInt: Represents integers with arbitrary precision. Example: 9007199254740991n
     (Note: BigInt is a newer addition to JavaScript and may not be supported in all environments)
     (BigInt literals are denoted with an 'n' at the end of the number)
    - Boolean: Represents logical values. Example: true, false
    - Null: Represents the intentional absence of any object value. Example: null
    - Undefined: Represents a variable that has been declared but not assigned a value. Example: undefined
    - Symbol: Represents a unique identifier. Example: Symbol('description')


    
2. Non-Primitive Data Types:
    - Object: Represents a collection of properties. Example: { name: "John", age: 30 }
    - Array: Represents an ordered list of values. Example: [1, 2, 3, 4, 5]
    - Function: Represents a reusable block of code. Example: function greet() { console.log("Hello!"); }
     

 objects and arrays are considered non-primitive data types because they can hold multiple values 
 and have properties or methods associated with them, 
 while primitive data types represent single values and do not have properties or methods.
 symbols and BigInt are also considered primitive data types in JavaScript, 
 but they are less commonly used compared to the other primitive types.
*/
// variable is a container for storing data values. In JavaScript, you can declare a variable using the var, let, or const keywords.
// The var keyword is function-scoped and can be redeclared and updated. 
// The let keyword is block-scoped and can be updated but not redeclared. 
// The const keyword is block-scoped and cannot be updated or redeclared.

// var score = 100; // this is the old way of declaring a variable, it is function-scoped and can be redeclared and updated. 
let score = 100; // this is the new way of declaring a variable, it is block-scoped and can be updated but not redeclared.
let name = "John"; // this is a string variable
let isloggedIn = true; // this is a boolean variable

// Object 
let person = ["jhon","doe","liza"] // this is an array variable
let user = { first_name: "John", last_name: "Doe", age: 30, is_logged_in: true }; // this is an object variable
 
let getscore = score; // this is a variable that holds the value of the score variable
console.log(getscore); // this will print the value of the getscore variable, which is 100