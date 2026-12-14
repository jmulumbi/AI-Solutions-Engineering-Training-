//One line comment


/* this is a longer,
 * multi-line comment
 */

//var declares a variables, optionally intializing it to a value
//let delcares a block scoped variable, optionally initializing it to a value
//const declares a block scoped value that can not be re assigned  

// function scope: The scope created within a function 
// block scope: The scope created with a pair of curly braces (a block)

//== checks if two values are equal after converting them to the same type 
//=== checks if both the value and the data type are identical withoiut converting anything 

//Data Types 
//typeof is used to check the type of different data values 
/**
 * Type	    |   typeof return value |	Object wrapper
    Null	    "object"	            N/A
    Undefined	"undefined"	            N/A
    Boolean	    "boolean"	            Boolean
    Number	    "number"	            Number
    BigInt	    "bigint"	            BigInt
    String	    "string"	            String
    Symbol	    "symbol"	            Symbol
 */

//Null type is inhabited by exactly one value: null 
//Undefined type is inhabited by exactly one value: undefined. 
// Undefined indicates absence of value while null indicates the absence of an object 

// 1
console.log(typeof null, typeof [], typeof NaN);
//

// // 2
// console.log(0 == "", 0 === "", null == undefined, null === undefined);

// // 3
// if ("0") console.log("A");
// if ([]) console.log("B");
// if (0) console.log("C");
// if ("") console.log("D");

// // 4
// var a = 1;
// { var a = 2; let b = 3; }
// console.log(a);
// console.log(b);

// // 5
// const t = { id: 1, priority: 2 };
// const u = t;
// u.priority = 5;
// console.log(t.priority, t === u);
// const c = { ...t };
// console.log(c === t);

// // 6
// const arr = [1, 2];
// arr.push(3);
// console.log(arr);

