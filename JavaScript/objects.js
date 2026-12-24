/**
 * Objects
 * An object is a collection of properties and a property is an assocation between a name (or key) and value. A property's value can be a function, in which case the property is known as a method 
 */
const value1 = 'value';
const value2 = 21;
const value3 = null;
const obj = {
  property1: value1, // property name may be an identifier
  2: value2, // or a number
  "property n": value3, // or a string
};

const myHonda = {
  color: "red",
  wheels: 4,
  engine: { cylinders: 4, size: 2.2 },
};

//Dot Notation
myHonda.color = "Black"
console.log(myHonda)

//Bracket Notation
myHonda["year"] = 2012
console.log(myHonda)


//Accessing Properties
const myObj = {};
const str = "myString";
const rand = Math.random();
const anotherObj = {};

// Create additional properties on myObj
myObj.type = "Dot syntax for a key named type";
myObj["date created"] = "This key has a space";
myObj[str] = "This key is in variable str";
myObj[rand] = "A random number is the key here";
myObj[anotherObj] = "This key is object anotherObj";
myObj[""] = "This key is an empty string";

console.log(myObj);
// {
//   type: 'Dot syntax for a key named type',
//   'date created': 'This key has a space',
//   myString: 'This key is in variable str',
//   '0.6398914448618778': 'A random number is the key here',
//   '[object Object]': 'This key is object anotherObj',
//   '': 'This key is an empty string'
// }
console.log(myObj.myString); // 'This key is in variable str'

//Using a constructor function 
//1. Define the object type by writing a constructor function. These are ususally assigned with a capital intial letter 
//2. Create an instance of the object with new 
class Person{

constructor(name,age,height){
    this.name = name;
    this.age = age;
    this.height = height 
}

displayName(name){
    return this.name
}

}

const person1 = new Person('Jake',21,175)
console.log(person1)
console.log(person1.name)
console.log(person1.age)
console.log(person1.height)

console.log(person1.displayName())


//Nonexistent properties of an object have the value undefined (and not null).








// // Animal properties and method encapsulation
// const animalProto = {
//   type: "Invertebrates", // Default value of properties
//   displayType() {
//     // Method which will display the type of animal
//     console.log(this.type);
//   },
// };

// // Create a new animal type called `animal`
// const animal = Object.create(animalProto);
// animal.displayType(); // Logs: Invertebrates

// // Create a new animal type called fish
// const fish = Object.create(animalProto);
// fish.type = "Fishes";
// fish.displayType(); // Logs: Fishes

//Enumerating Properties
//for...in loops. This method traverses all of the enumerable string properties of an object as well as its prototype chain
//Object.keys(). This method returns an array with only the enumerable own string proeprties names 
//Object.getOwnPropertyNames(). This method returns an array containing all the own string property names in the object, regardless if they are enumerable or not 



//Deleting a property
const myCar = {
    color: "Black",
    year: 2026,
    brand: "Toyota"
}
delete myCar.brand
console.log(myCar)

//Destructuring syntax is a Javascript syntax that makes it possible to unpack the arrays or properties from objects into distinct variables 
// const { a, b } = obj;
// const { a: a1, b: b1 } = obj;
// const { a: a1 = aDefault, b = bDefault } = obj;
// const { a, b, ...rest } = obj;
// const { a: a1, b: b1, ...rest } = obj;
// const { [key]: a } = obj;

// 1. Object shorthand creation + destructuring matching keys
const a = 1;
const b = 2;
const c = 3;

const obj1 = { a, b, c };
console.log("obj1:", obj1); // { a: 1, b: 2, c: 3 }

const { a: aFromObj, b: bFromObj, c: cFromObj } = obj1;
console.log("destructured obj1:", aFromObj, bFromObj, cFromObj); // 1 2 3

// 2. Object literal with custom property names + destructuring into variables
// const x = 10;
// const y = 20;
// const z = 30;

// const obj3 = { prop1: x, prop2: y, prop3: z };
// console.log("obj3:", obj3); // { prop1: 10, prop2: 20, prop3: 30 }

// const { prop1: first, prop2: second, prop3: third } = obj3;
// console.log("destructured obj3:", first, second, third); // 10 20 30


//Rest Properties and Rest Elements
//You can end a destructuring pattern with a rest property ...rest.
//For objects it copies all enumerable own properties of the object that are already not picked off by the destructuring pattern into a new object called rest  x x
// const { atri, ...others } = { atri: 1, atri2: 3, atri3: 3 };
// console.log(others); // { b: 2, c: 3 }

//Spread Syntax 
//Spread syntax has no return value of its own 
//It can be used when all elements from an object or array need to be included in a new array or object 

const array = [1, 2, 3];
const object = { ...array }; // { 0: 1, 1: 2, 2: 3 }

// All primitives can be spread in objects. Only strings have enumerable own properties, and spreading anything else doesn't create properties on the new object.
const object2 = { ...true, ..."test", ...10 };
// { '0': 't', '1': 'e', '2': 's', '3': 't' }
console.log(object2)

// Spread in object literals
// Copying and merging objects
// You can use spread syntax to merge multiple objects into one new object.
// const ob = { foo: "bar", x: 42 };
// const ob1 = { foo: "bar", x: 42 };
// const ob2 = { bar: "baz", y: 13 };

// const mergedObj = { ...ob, ...ob1 ,...ob2};
// console.log(mergedObj)

// { foo: "bar", x: 42, bar: "baz", y: 13 }
// A single spread creates a shallow copy of the original object (but without non-enumerable properties and without copying the prototype), similar to copying an array.
const clonedObj = { ...obj1 };
// { foo: "bar", x: 42 }

//JSON.parse()
//JSON.parse() parses a JSON string, constructing the Javascript value or ibject describe by the string 

//Description
//JSON.parse() parseas a JSON string according to the JSON grammar, then evaluates the string as if its a JavaScript expression 

//Return Value
//The Object,Array,string,number,boolean or null value correspondng with the given JSON text 

// const json = '{"result":true, "count":42}';
// const p = JSON.parse(json);

// console.log(p.count);
// // Expected output: 42

// console.log(p.result);
// // Expected output: true

//JSON.stringify()
//JSON.stringify converts a JavaScript value to a JSON string
//Description
//JSON.stringify converts a value to the JSON notation that the value represents 

console.log(JSON.stringify({ x: 5, y: 6 }));
// Expected output: '{"x":5,"y":6}'
console.log(
  JSON.stringify([new Number(3), new String("false"), new Boolean(false)]),
);
// Expected output: '[3,"false",false]'

console.log(JSON.stringify({ x: [10, undefined, function () {}, Symbol("")] }));
// Expected output: '{"x":[10,null,null,null]}'

console.log(JSON.stringify(new Date(2006, 0, 2, 15, 4, 5)));
// Expected output (in UTC): '"2006-01-02T15:04:05.000Z"



//Node Testing
//A test passes if it finishes without throwing an erro and fails if any error is thrown 

//node:test and node:assert are two separate tools that work together
//node:test is the runner: It finds your tests, executes them one by one, catches any errors they throw, and prints a green check mark or red cross 
//node:assert is the checker. Its job is to simply throw an AssertionError when a value does not match what you expected 

//Every test takes two arguements: a human readable description and a callback function containing your checks 

// import test from 'node:test';
// import assert from 'node:assert/strict';

// test('describes what the code should do', () => {
//   // 1. Run your code
//   const result = 2 + 2;

//   // 2. Check the result (throws an error if false)
//   assert.strictEqual(result, 4);
// });

/**
 * Synchronous functions: Node runs the callback from top to bottom. If no line throws an error, the test passes.
 * 
 * Asynchronous functions: Add async before () => and await your promises. Node waits for the promise to finish before deciding if the test passed or failed.
 *
 * 
 * If your function returns a single primitive
 * Use assert.strictEqual(actual, expected). 
 * Why?: Checks value and type 
 * 
 * 
 * If your function returns an object or an array
 * Use assert.deepStrictEqual(actual, expected). 
 * Why?: strictEqual fails on { a: 1 } === { a: 1 } because they are two separate objects in memory. deepStrictEqual opens them up and checks every property inside.
 * 
 * If your function returns an intentional errot( invalud input)
 * Use assert.throws(()=> fn(), expectedError)
 *  
 */

const o = { a: 1, b: { c: 2 } };
const copy = { ...o };
copy.b.c = 99;
console.log(o.b.c);
//Expected: 99
//Actual: 99

// 2
const { x, y = 5, ...others } = { x: 1, z: 3, w: 4 };
console.log(x, y, others);
//Expected: 1 , 5 , {z:3,w:4
//Actua:1 5 { z: 3, w: 4 }
console.log(JSON.stringify({ a: undefined, b: () => 1, c: NaN, d: [undefined] }));

//Expected {"a":undefined, "b": () => 1, "c":NaN,"d":undefined}
//Actual: {"c":null,"d":[null]} 
// Mistake I Made: JSON doesnt have types for undefined, functions, or NaN so JSON.stringify normalizes them depending where they sit
// a: undefined Object properties whose values are undefined are mitted completely 
//b: () => 1 Functions inside objects are omitted completely 
//c: NaN serialize as null 
//d:[undefined] inside an array undefiend functions become null so array indices stay aligned



// 4
console.log(JSON.parse('{"n": 1}').n + JSON.parse('{"n": "1"}').n);
console.log({n:"1"}.n)
//Expected: {n:1} + {n:"1"}
//Actual: 11 Mistake I made: I did not account for the .n which would access the value of 1 for both of the parsed dictonary 

// 5
const p = { name: "A" };
function rename(obj) 
{ 
    obj.name = "B"; return obj; 
}
const q = rename(p);
console.log(p.name, p === q);
//Expected: B, true
//Actual:B true


// Part B: Build normalizeTicket(rawJson) (40 min). It takes a raw JSON string and returns always the same shape: { ok: true, value } or { ok: false, error }. Because it never changes shape, your callers never need to check what kind of thing came back.

// Example inputs and expected behaviour:

function normalizeTicket(json){
    //Ideas 
    //Destructuring: Giving the required keys values and dropping the others 
    //Destructure First
    let parsedText;
    try {
        parsedText = JSON.parse(json)
    } catch (error) {
        return {ok: false,error: "Invalid JSON FIle" }
    }

    if (Array.isArray(parsedText)|| parsedText === null || typeof parsedText !== 'object'){
        return {ok: false,error: "Error" }
    }

    const {id, title, priority, tags} = parsedText

    if (id === null|| id === ""){
         return {ok: false,error: "Null and Empty Strings Present" }
    }

    const intID = Number(id)

    if (intID !== Number.isInteger(intID)){
         return {ok: false,error: "Invalid Integer " }
    }
}

const test = `{
    "id":"7",
    "title":"  VPN down ",
    "priority":"2",
    "tags":["network"],
    "extra":"x"
}`

console.log(normalizeTicket(`{
    "id":"7",
    "title":"  VPN down ",
    "priority":"2",
    "tags":["network"],
    "extra":"x"
}`
))
// console.log(normalizeTicket('Not JSON'))

// // const { atri, ...others } = { atri: 1, atri2: 3, atri3: 3 };
// // console.log(others); // { b: 2, c: 3 }

// console.log(typeof test.id) //Should be number or numeric string,converted to a number 
// console.log(typeof test.title) //Trimmed-Non Empty, At most 100 characters 
// console.log(typeof test.priority) //Integer 1 to 5, as a number or numeric string 
// console.log(typeof test.tags) //Optional array of strings,defaults to []
// console.log(typeof test.extra)//removes 


// for (keys in test ){
//     console.log(test)
// }

// console.log(test)
// console.log(JSON.parse(test))


// normalizeTicket('{"id":"7","title":"  VPN down ","priority":"2","tags":["network"],"extra":"x"}')
// // { ok: true, value: { id: 7, title: "VPN down", priority: 2, tags: ["network"] } }
// // note: `extra` is dropped

// normalizeTicket('not json')            // { ok: false, error: "..." }
// normalizeTicket('{"id":1,"title":""}') // { ok: false, error: "..." }