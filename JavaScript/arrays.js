//Arrays will be important because an API returns a list of results, a database returns a list of rpws. a csv a list of records. The methods below help to shape the rest of it 

//Objective:
// 1.Be able to choose the right method for a task 
// map 
// filter 
// find 
// reduce 
// sort 
// some 
// every)
// 2.Predict what each method returns, including when it returns undefined.
// 3.Know which methods mutate the original array and which don't.
// Build a summary object from a list with reduce.


//4.What each method takes in and what it returns
// 5.Which methods mutate (sort, push, reverse, splice) and which return a new array (map, filter, slice)
// 6.Why reduce needs an initial value
// 7.Why sort() without a comparison function sorts as strings

// const t = [1,-2,4]
// t.push(5) // Adds a number to the end of the array 
// console.log(t)
// //forEach iterates through each element in the array
// //forEach calls the function for each of the items in the array, always passing the individual item as an arguement 
// t.forEach(index => {
//     console.log(index)
// });
// //In React it is preferable to use the method conacat, which create a new array with the added item. This ensures the original array is unchanged
// const x = [2,3,4]
// const y = x
// y.push(6)
// console.log(y === x)// Expected:True Actual:True 
// //concat returns a new array which contains the contents of the old array but with the new item 
// const r = x.concat(5)
// console.log(r === x) //Expected: False Actual: False 
// console.log(x,y,r) 
// //Expected: [ 2, 3, 4, 6 ] [ 2, 3, 4, 6 ] [ 2, 3, 4, 6, 5 ]
// //Actual: [ 2, 3, 4, 6 ] [ 2, 3, 4, 6 ] [ 2, 3, 4, 6, 5 ]

// //Map method 
// //Map creates a new array for which the function given as a parameter is used to create items 

// const q = [2,3,4,5,6,7,8]
// q1 = q.map(value => value * 2)
// console.log(q1)

// const [a,b,...c] = q
// console.log(a,b)
// console.log(c)

// //Sort Method
// //Sort sorts the elements of an array in place and returns a reference to the same array 
// //The default order is ascending, built upon converting elements into strings then comparing their sequences of UTF-16 code unit values 
// //To sort the elements without mutating the original array use toSorted()
// const months = ['Jan','Feb','March','April']
// const sortedMonths = months.sort()
// console.log(sortedMonths) // Expected Output: ["April","Feb","Jan","March"] Actual:[ 'April', 'Feb', 'Jan', 'March' ]
// console.log(sortedMonths === months) //Expected:True Actual: True

// //Filter 
// //Filter method creates a shallow copy of a portion of a given array, filtered down to just the elements from the given array that pass the test implemented by the provided function
// //Should return a truthly value to keep the element of the resulting array and a falsy value otherwise 
// // If no elements meet the test requirements an exmpty array is returned: []
// //Iterative method 
// const words = ["spray", "elite", "exuberant", "destruction", "present"];

// const result = words.filter(word => word.length > 5)
// console.log(result)

// function isBigEnough(value){
//     return value >= 10;
// }

// const filtered = [12, 5, 8, 130, 44].filter(isBigEnough)// Expected [12,130,44] Actual: [12,130,44]
// console.log(filtered) 

// //Find
// //Find returns the first element in the provided array that satisfies the provided testing function. If no values satisfy the testing function, undefined is returned
// //If you need the index of the found element in the array, use findIndex()
// //If you need to find the index of the value, use indexOf()
// //If you need to find if a value exists use includes()


// const array = [5, 1, 8, 130, 44]; //Expected: 44 Actual: 44

// const found = array.find(element => element > 10);

// console.log(found)

// //Find an object in an array by one of its properties

// const inventory = [
//   { name: "apples", quantity: 2 },
//   { name: "bananas", quantity: 0 },
//   { name: "cherries", quantity: 5 },
// ];

// function isCherries(fruit) {
//   return fruit.name === "cherries";
// }

// console.log(inventory.find(isCherries));
// // Expected: { name: 'cherries', quantity: 5 } Actual:{ name: 'cherries', quantity: 5 } 

// const bananas = inventory.find(({name})=> name == "bananas")
// console.log(bananas)

// //Reduce
// //Reduce takes a list of items, runds a function on each one from left to right and squashes them all down into onse single result such as total sum, single object or combiend string

// //Returns a value that results from running the reducer function to completion over the entire array 

// const numbers = [5, 1, 8, 130, 44];

// const totalSum = numbers.reduce((total,number) => total + number,5)
// //const variable = array.reduce((accumulator,currentValue) => {
//     //return accumulator + currentValue
//     //}, 0 <-- initial value)




// console.log(totalSum)

// const scores = [500, 1, 8, 13, 44];

// const highest = scores.reduce((bestSoFar, currentScore) => {
//   return currentScore > bestSoFar ? currentScore : bestSoFar;
// },scores[0]);

// console.log(highest); // 130

// //Building an object

// const fruits = ["apple", "banana", "apple"];

// const counts = fruits.reduce((accumulator, currentValue) => {
//   accumulator[currentValue] = (accumulator[currentValue] || 0) + 1;
//   return accumulator;
// }, {}); // <--- initialValue is a fresh empty object {}

// //Some
// //If you need to find if any element satisfies the provided testing function use some()
// //Some method returns true if it finds an element in the array that sstisfies the provided testing function. Otherwise, it returns false 

// const list = [1, 2, 3, 4, 5];

// const even = list.some((element) => element % 2 === 0);

// console.log(even)

// //Every
// //Every returns false if it finds an element in the array that does not satisy the provided testing function 

// const isBelowThreshold = (currentValue) => currentValue < 40;

// const test = [1, 30, 390, 29, 10, 13];

// console.log(test.every(isBelowThreshold))

//Slice
//Slice returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included: non inclusive) where start and end represent the inded of items in that array. The original array will not be modifeid 



//Block 2: Practical (80 min, MANDATORY)

// Part A: Predict first (20 min). Write your predicted output in journal/day-03.md before running anything. Include errors.


// 1
console.log([1, 2, 3].map(n => n * 2));
//Expected: [2,4,6]
//Actual: [2,4,6]
console.log([1, 2, 3].map(n => { n * 2 }));
//Expected: undefined/error 
//Acual:[undefined,undefined, undefined ]

// 2
console.log([5, 1, 10].sort());
//Exptected: [1,5,10]
//Actual: [1,10,5] Reason: Becuase sort converts values to string then arranges them based on their UTF-8 codes 

// 3
console.log([1, 2, 3, 4].filter(n => n % 2));
//Expected [2,4]
//Actual  [1,3]

// 4
console.log([1, 2, 3].reduce((sum, n) => sum + n));
//Expected: 6 
//Actual: 6 
// console.log([].reduce((sum, n) => sum + n));
//Expected:[] 
//Actual: TypeError: Reduce of empty array with no initial value

// 5
const a = [3, 1, 2];
const b = a.slice().sort();
const c = a.sort();
console.log(a === c, a === b, a);
//Expected: True, False, [1,2,3]
//Actual: True, False, [1,2,3]

// Part B: Build (60 min). Use this data:

const tickets = [
  { id: 1, category: "network", priority: 1, status: "open",   hoursOpen: 30 },
  { id: 2, category: "billing", priority: 3, status: "closed", hoursOpen: 5 },
  { id: 3, category: "network", priority: 2, status: "open",   hoursOpen: 12 },
  { id: 4, category: "access",  priority: 4, status: "open",   hoursOpen: 48 },
  { id: 5, category: "billing", priority: 1, status: "open",   hoursOpen: 3 },
  { id: 6, category: "access",  priority: 2, status: "closed", hoursOpen: 20 },
];

// Write these four functions:
// 1.openTickets(tickets) returns only the open tickets.
function openTickets(tickets) {
    if (!Array.isArray(tickets)){
        return []
    }
    const open = tickets.filter((ticket) => ticket.status === "open")
    return open
}
// console.log(openTickets(tickets))



// countByCategory(tickets) returns an object like { network: 2, ... }. Use reduce.
function countByCategory(tickets){
    if (!Array.isArray(tickets)){
        return {}
    }
    const countCategory = tickets.reduce((finalCategory,ticket) => {
    finalCategory[ticket.category] = (finalCategory[ticket.category] || 0 ) + 1;
    return finalCategory;
},{});
return countCategory
}
// console.log(countByCategory(tickets))


// // console.log(countByCategory(tickets))
// // JSON.stringify(tickets)
// // averageHoursOpen(tickets) returns the average hoursOpen. Decide what an empty array should return, and write that decision as a comment.
function averageHoursOpen(tickets){

    //An empty array, an array equal to null or one that is undefined will return a message "Invalid Object Used"
    if (!Array.isArray(tickets)||tickets === null || tickets === undefined || tickets.length === 0){
        return "Invalid Object Used" 
    }
    const totalHours = tickets.reduce((total,ticket) => {
        return total + ticket.hoursOpen
    },0);
    return totalHours/tickets.length
}

console.log(averageHoursOpen(tickets))



// oldestOpen(tickets, n) returns the n open tickets that have been open longest, longest first.
function oldestOpen(tickets,n){
    if (!Array.isArray(tickets)){
        return []
    }
    const ticketsArray = [...tickets]
    // const sortedTickets = ticketsArray.sort((a,b) => b.hoursOpen - a.hoursOpen)
    // return sortedTickets.slice(0,n)
    const openArray = openTickets(tickets)
    const oldestTickets = openArray.sort((a,b) => b.hoursOpen - a.hoursOpen)
    return oldestTickets.slice(0,n)
}
console.log(oldestOpen(tickets,2))


