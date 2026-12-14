//One line comment

/* this is a longer,
 * multi-line comment
 */

//var declares a variables, optionally intializing it to a value:
//Used gloabally or 
//let delcares a block scoped variable, optionally initializing it to a value
//const declares a block scoped value that can not be re assigned  

// function scope: The scope created within a function 
// block scope: The scope created with a pair of curly braces (a block)

// == checks if two values are equal after converting them to the same type 
// === checks if both the value and the data type are identical withoiut converting anything 

//Data Types 
//typeof is used to check the type of different data values 
/**
 * Type	    |   typeof return value |	Object wrapper
    Null	      "object"	               N/A
    Undefined	"undefined"	            N/A
    Boolean	    "boolean"	            Boolean
    Number (NaN) "number"	            Number
    BigInt	    "bigint"	            BigInt
    String	    "string"	            String
    Symbol	    "symbol"	            Symbol
 */

//Null type is inhabited by exactly one value: null 
//Undefined type is inhabited by exactly one value: undefined. 
// Undefined indicates absence of value while null indicates the absence of an object 

/**
 * Truthly values are values that are considered true when encountered in a Boolean context 
 * 
 *All values are truthy except false, 0, -0, 0n, "", null, undefined, NaN, and document.all.
 * 
 * if (true);
 * if ({});
 * if ([]);
 * if (42);
 * if ("0");
 * if ("false");
 * if (new Date());
 * if (-42);
 * if (12n);
 * if (3.14);
 * if (-3.14);
 * if (Infinity);
 * if (-Infinity);
 */

 /**Redeclarations  
  * 
  *Var declarations are not scoped to blocks so this applies
  * let a = 1;
  * {var a = 1; // SyntaxError: Identifier 'a' has already been declared}
  * 
  * 
  *Where let is in a child scope of var, not the same scope:
  * var a = 1; 
  * {let a = 2;}// No error 
  * 
 */

// 1
console.log(typeof null, typeof [], typeof NaN);
//Expected: object object number 


// 2
console.log(0 == "", 0 === "", null == undefined, null === undefined);
//Expected: false false true false 
//Actual Results: true false true false  

// 3
if ("0") console.log("A");
//Expected: A
//Actual: A
if ([]) console.log("B");
//Expected: B
//Actual: B
if (0) console.log("C");
//Expected: nothing in the console
//Actual: nothing in the console
if ("") console.log("D");
//Expected: Nothing in the console
//Actual: Nothing in console

// 4
var a = 1;
{ var a = 2; let b = 3; }
console.log(a); //Expected: 2 Actual: 2 
//console.log(b); //Expected: 2 Actual: Reference error b is not defined 

// 5
const t = { id: 1, priority: 2 };
const u = t; // u: { id: 1, priority: 2 };
u.priority = 5; //
console.log(t.priority, t === u); //Expected: 5 False Actual: 5 true (how is it true)
const c = { ...t }; 
console.log(c === t); //Expected: false  Actual: false 
console.log(typeof c, typeof t)

// 6
const arr = [1, 2];
arr.push(3);
console.log(arr); //Expected [1,2,3] Actual: [1,2,3]

