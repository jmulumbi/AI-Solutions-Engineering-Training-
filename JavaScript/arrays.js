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
//Map creates a new array for which the function given as a parameter is used to create items 

const q = [2,3,4,5,6,7,8]
q1 = q.map(value => value * 2)
console.log(q1)

const [a,b,...c] = q
console.log(a,b)
console.log(c)

//Sort Method
//Sort sorts the elements of an array in place and returns a reference to the same array 
//The default order is ascending, built upon converting elements into strings then comparing their sequences of UTF-16 code unit values 
//To sort the elements without mutating the original array use toSorted()
const months = ['Jan','Feb','March','April']
const sortedMonths = months.sort()
console.log(sortedMonths) // Expected Output: ["April","Feb","Jan","March"] Actual:[ 'April', 'Feb', 'Jan', 'March' ]
console.log(sortedMonths === months) //Expected:True Actual: True

//Filter 
//Filter method creates a shallow copy of a portion of a given array, filtered down to just the elements from the given array that pass the test implemented by the provided function
//Should return a truthly value to keep the element of the resulting array and a falsy value otherwise 
// If no elements meet the test requirements an exmpty array is returned
//Iterative method 
const words = ["spray", "elite", "exuberant", "destruction", "present"];

const result = words.filter(word => word.length > 5)
console.log(result)

function isBigEnough(value){
    return value >= 10;
}

const filtered = [12, 5, 8, 130, 44].filter(isBigEnough)
console.log(filtered)
