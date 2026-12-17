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

const t = [1,-2,4]
t.push(5) // Adds a number to the end of the array 
console.log(t)
//forEach iterates through each element in the array
//forEach calls the function for each of the items in the array, always passing the individual item as an arguement 
t.forEach(index => {
    console.log(index)
});
//In React it is preferable to use the method conacat, which create a new array with the added item. This ensures the original array is unchanged
const x = [2,3,4]
const y = x
y.push(6)
console.log(y === x)// Expected:True Actual:True 
//concat returns a new array which contains the contents of the old array but with the new item 
const r = x.concat(5)
console.log(r === x) //Expected: False Actual: False 
console.log(x,y,r) 
//Expected: [ 2, 3, 4, 6 ] [ 2, 3, 4, 6 ] [ 2, 3, 4, 6, 5 ]
//Actual: [ 2, 3, 4, 6 ] [ 2, 3, 4, 6 ] [ 2, 3, 4, 6, 5 ]

//Map method 

