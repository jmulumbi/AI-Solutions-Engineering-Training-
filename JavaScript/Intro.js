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

// Part B: Write a function (45 min). Write classifyTicket(ticket) that returns a string:

// "urgent" if priority is 1 or 2
// "normal" if priority is 3 or 4
// "low" for any other valid number
// "invalid" if priority isn't a number, or the ticket itself is missing

// Decide for yourself what should count as invalid, and write that decision in a comment. Then write a test table (an array of { input, expected }) and a loop that runs them all and prints pass or fail.

// Acceptance criteria:

// Journal has predictions written before outputs, plus a one-line explanation for each mismatch
// classifyTicket has at least 8 tests, covering "2" (string), NaN, undefined, null, 0, a negative number, and an n-style boundary like 2 and 3
// Expected values were written before you ran them
// Every test passes, or you can explain why one failing is correct


function classifyTicket(tickets){
   if (!Array.isArray(tickets)){
      return 'Invalid Object For Function'
   }

  var ticket_report = ""
  for (let x = 0; x < tickets.length; x++ ){
   const p = tickets[x].priority
   const ticketId = tickets[x].id
   //What is decided as 'Invalid is based on whether the value for the key is null or is not a number by checking whether the type of data is a "number and checking whether " if the priority is less than or equal to 0 '
   if (p === null || typeof p !== "number" || !Number.isInteger(p)|| p <= 0 ) {
      //  ticket_report += `ID ${ticketId}: Invalid\n`
      return invalid 
    }
    else if (p === 1 || p === 2){
      ticket_report += `ID ${ticketId}: Urgent\n`
    }
    else if (p === 3 || p === 4){
       ticket_report += `ID ${ticketId}: Normal\n`
    }
    else{
       ticket_report += `ID ${ticketId}: Low\n`
    }
  }
  return ticket_report
}

// function classifyTicket(tickets){
//    const p = tickets.priority;
//    if (typeof p !== "number" || !Number.isInteger(p)) return "Invalid"

//    if (p === 1 || p === 2) return "Urgent";
//    if (p === 3 || p === 4) return "Normal"
//    return "Low"
// }



/**
 classifyTicket has at least 8 tests:
 Covering "2" (string)
 */
const tickets1 = [{
  id: 1,
  priority: 3
},
 {
   id: 2,
   priority: "2"
   
 },
 {
   id:3,
   priority:1
   
 },
 {
   id:4,
   priority:1
 },
{
  id:5,
  priority:4
}
]
//Practice Test
console.log(classifyTicket(tickets1))
console.log('Test 1')
console.log(classifyTicket(tickets1))
//Expected:
// ID 1: Normal
// ID 2: Invalid 
// ID 3: Urgent
// ID 4: Urgent
// ID 5: Normal
//Actual:
// ID 1: Normal
// ID 2: Invalid
// ID 3: Urgent
// ID 4: Urgent
// ID 5: Normal

// Priority is NaN
const tickets2 = [{
  id: 1,
  priority: 3
},
 {
   id: 2,
   priority: 2
   
 },
 {
   id:3,
   priority:1
   
 },
 {
   id:4,
   priority:'abc'
 },
{
  id:5,
  priority:4
}]
//Expected:
// ID 1: Normal
// ID 2: Urgent 
// ID 3: Urgent
// ID 4: Invalid 
// ID 5: Normal
//Actual:
// ID 1: Normal
// ID 2: Urgent 
// ID 3: Urgent
// ID 4: Invalid
// ID 5: Normal
console.log('Test 2')
console.log(classifyTicket(tickets2))
//  Priority is undefined
var priority;
const tickets3 = [{
  id: 1,
  priority: 3
},
 {
   id: 2,
   priority: 2
   
 },
 {
   id:3,
   priority:1
   
 },
 {
   id:4,
   priority:1
 },
{
  id:5,
  priority:priority
}]
console.log('Test 3')
console.log(classifyTicket(tickets3))
//Expected:
// ID 1: Normal
// ID 2: Urgent
// ID 3: Urgent
// ID 4: Urgent
// ID 5: Invalid
//Actual:
// ID 1: Normal
// ID 2: Urgent
// ID 3: Urgent
// ID 4: Urgent
// ID 5: Invalid 
//  Priority is null, 
const tickets4 = [{
  id: 1,
  priority: 3
},
 {
   id: 2,
   priority: 4
   
 },
 {
   id:3,
   priority:1
   
 },
 {
   id:4,
   priority:1
 },
{
  id:5,
  priority:null
}]
//Expected:
// ID 1: Normal
// ID 2: Normal 
// ID 3: Urgent
// ID 4: Urgent
// ID 5: Invalid
//Actual:
// ID 1: Normal
// ID 2: Normal
// ID 3: Urgent
// ID 4: Urgent
// ID 5: Invalid 
console.log('Test 4')
console.log(classifyTicket(tickets4))
//  Priority is 0,
const tickets5 = [{
  id: 1,
  priority: 3
},
 {
   id: 2,
   priority: 0
   
 },
 {
   id:3,
   priority:1
   
 },
 {
   id:4,
   priority:1
 },
{
  id:5,
  priority:4
}]
//Expected:
// ID 1: Normal
// ID 2: Invalid
// ID 3: Urgent
// ID 4: Urgent
// ID 5: Normal
//Actual:
// ID 1: Normal
// ID 2: Invalid
// ID 3: Urgent
// ID 4: Urgent
// ID 5: Normal
console.log('Test 5')
console.log(classifyTicket(tickets5))
//  A negative number,
const tickets6 = [{
  id: 1,
  priority: 3
},
 {
   id: 2,
   priority: -5
   
 },
 {
   id:3,
   priority:1
   
 },
 {
   id:4,
   priority:1
 },
{
  id:5,
  priority:4
}]
//Expected:
// ID 1: Normal
// ID 2: Invalid 
// ID 3: Urgent
// ID 4: Urgent
// ID 5: Normal
//Actual:
// ID 1: Normal
// ID 2: Invalid 
// ID 3: Urgent
// ID 4: Urgent
// ID 5: Normal
console.log('Test 6')
console.log(classifyTicket(tickets6))
//  An n-style boundary like 2 and 3
const tickets7 = [{
  id: 1,
  priority: 3
},
 {
   id: 2,
   priority: 4
   
 },
 {
   id:3,
   priority:2
   
 },
 {
   id:4,
   priority:1
 },
{
  id:5,
  priority:4
}
]
//Expected:
// ID 1: Normal
// ID 2: Normal 
// ID 3: Urgent
// ID 4: Urgent
// ID 5: Normal
//Actual:
// ID 1: Normal
// ID 2: Normal
// ID 3: Urgent
// ID 4: Urgent
// ID 5: Normal
console.log('Test 7')
console.log(classifyTicket(tickets7))

//Float as priority (Edge Question:Should priority be a range between 1 and 2 for Urgent or exact values one/two strictly for urgent )
const tickets8 = [{
  id: 1,
  priority: 3
},
 {
   id: 2,
   priority: 4
   
 },
 {
   id:3,
   priority:2
   
 },
 {
   id:4,
   priority:1.5
 },
{
  id:5,
  priority:4
}
]
//Expected:
// ID 1: Normal
// ID 2: Normal
// ID 3: Urgent
// ID 4: Invalid
// ID 5: Normal
//Actual:
// ID 1: Normal
// ID 2: Normal
// ID 3: Urgent
// ID 4: Invalid
// ID 5: Normal
console.log('Test 8')
console.log(classifyTicket(tickets8))


const tests = [
  {name: "Covering '2' (string) Test",
  input: tickets1,
  expected: "ID 1: Normal\nID 2: Invalid\nID 3: Urgent\nID 4: Urgent\nID 5: Normal\n"},
    {name: "Priority is NaN Test",
  input: tickets2,
  expected: "ID 1: Normal\nID 2: Urgent\nID 3: Urgent\nID 4: Invalid\nID 5: Normal\n"},
    {name: "Priority Is Undefined Test",
  input: tickets3,
  expected: "ID 1: Normal\nID 2: Urgent\nID 3: Urgent\nID 4: Urgent\nID 5: Invalid\n"},
    {name: "Priority Is Null Test",
  input: tickets4,
  expected: "ID 1: Normal\nID 2: Normal\nID 3: Urgent\nID 4: Urgent\nID 5: Invalid\n"},
    {name: "Priority Is 0 Test",
  input: tickets5,
  expected: "ID 1: Normal\nID 2: Invalid\nID 3: Urgent\nID 4: Urgent\nID 5: Normal\n"},
    {name: "Negative Number Test",
  input: tickets6,
  expected: "ID 1: Normal\nID 2: Invalid\nID 3: Urgent\nID 4: Urgent\nID 5: Normal\n" },
    {name: " N-style Boundary (Like 2 and 3) Test",
  input: tickets7,
  expected: "ID 1: Normal\nID 2: Normal\nID 3: Urgent\nID 4: Urgent\nID 5: Normal\n" },
    {name: "Float As Priority",
  input: tickets8,
  expected: "ID 1: Normal\nID 2: Normal\nID 3: Urgent\nID 4: Invalid\nID 5: Normal\n"},
]
for (let x = 0; x < tests.length; x++){
  var actualResults = classifyTicket(tests[x].input)
  if ( actualResults === tests[x].expected ){
    console.log(`${tests[x].name} passed`)
  }
  else {console.log(`${tests[x].name}Test Failed\nYour Input:\n${actualResults}\nExpected Output\n${tests[x].expected}`)}

}

// Block 3: AI-assisted review (30 min)

// Give your classifyTicket and tests to an AI tool:

// "List edge cases my tests miss and any inputs that could break this function."

// Then verify every claim by running it. Write down one suggestion that was valid, and one that was wrong or unnecessary, with proof.

// One edge case that my code did not account for is that my tests does not account for whether my input 
// is an array or not. I could add a check to see whether the input is an array or not. I could add a check in the beginning to see whether the object is an array

//One edge case I think was wrong was 

// Non-integer numbers (1.5, 2.5, 3.1): Your comment asks whether priority should allow ranges/floats or only exact integers/valid numbers; your current code neither accepts 1.5 as urgent nor explicitly marks it Invalid.

//My check does account for this can ensures the float is invalid

console.log(Number(""),0 == null)