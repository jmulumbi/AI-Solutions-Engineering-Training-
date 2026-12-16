//1. Rewrite classifyTicket(ticket) to take one ticket and return "urgent", "normal", "low" or "invalid".
function classifyTicket(tickets){
   if (!tickets || !(typeof tickets === "object")){
      return 'Invalid Object For Function'
   }

   const p = tickets.priority

    if (!Number.isInteger(p)|| p <= 0 ) { return "Invalid" }
    if (p === 1 || p === 2){ return "Urgent" }
    if (p === 3 || p === 4){ return "Normal" }
    return "Low"

}

/**
 * 2.Test table with at least 12 cases
 */

const tests = [
    {
        name: "Ugrent Test",
        input: { id: 1, priority: 1 },
        expected: "Urgent"
    
    },
    {
        name: " Normal Test",
        input: { id: 2, priority: 3 },
        expected: "Normal"
    
    },
    {
        name: " Low Test",
        input: { id: 3, priority: 7 },
        expected: "Low"
    
    },
    {
        name: " Negative test",
        input: { id: 3, priority: -1 },
        expected: "Invalid"
    
    },
    {
        name: " String Not A Number Test",
        input: { id: 4, priority: "2" },
        expected: "Invalid"
    
    },
    {
        name: " Float Number Test",
        input: { id: 4, priority: 2.5 },
        expected: "Invalid"
    
    },
    {
        name: "Undefined Test",
        input: undefined,
        expected: "Invalid Object For Function"
    
    },
    {
        name: "Null Test",
        input: { id: 4, priority: null },
        expected: "Invalid"
    
    },
    {
        name: "NaN Test (String)",
        input: { id: 4, priority: "abc" },
        expected: "Invalid"
    
    },
    {
        name: "Boolean Test",
        input: { id: 4, priority: true },
        expected: "Invalid"
    
    },
    {
        name: "Infinity Test",
        input: { id: 4, priority: Infinity },
        expected: "Invalid"
    
    },
        {
        name: "Array Test",
        input: { id: 4, priority: [] },
        expected: "Invalid"
    
    }
]



for (let x = 0; x < tests.length; x++){
  var actualResults = classifyTicket(tests[x].input)
  if ( actualResults === tests[x].expected ){
    console.log(`${tests[x].name} passed`)
  }
  else {console.log(`${tests[x].name} Failed\nYour Output:\n${actualResults}\nExpected Output\n${tests[x].expected}`)}

}
/**
 * Test 1
 * Expected Output: Urgent
 * Actual Output: Urgent
 * 
 * Test 2
 * Expected Output: Normal
 * Actual Output: Normal 
 * 
 * Test 3
 * Expected Output: Low
 * Actual Output: Low
 * 
 * Test 4
 * Expected Output: Invalid 
 * Actual Output: Invalid
 * 
 * Test 5
 * Expected Output: Invalid 
 * Actual Output: Invalid
 * 
 * Test 6
 * Expected Output: Invalid 
 * Actual Output: Invalid
 * 
 * Test 7
 * Expected Output: Invalid Object For Function
 * Actual Output: Invalid Object For Function
 * 
 * Test 8
 * Expected Output: Invalid 
 * Actual Output: Invalid
 * 
 * Test 9 
 * Expected Output: Invalid 
 * Actual Output: Invalid
 * 
 * Test 10 
 * Expected Output: Invalid 
 * Actual Output: Invalid
 * 
 * Test 11
 * Expected Output: Invalid 
 * Actual Output: Invalid
 * 
 * Test 12
 * Expected Output: Invalid 
 * Actual Output: Invalid
 */

console.log(Number(""),0 == null)