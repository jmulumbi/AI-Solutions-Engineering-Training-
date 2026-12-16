//1. Rewrite classifyTicket(ticket) to take one ticket and return "urgent", "normal", "low" or "invalid".
function classifyTicket(ticket){
   if (!ticket || !(typeof ticket === "object")){
      return 'invalid'
   }

   const p = ticket.priority

    if (!Number.isInteger(p)|| p <= 0 ) { return "invalid" }
    if (p === 1 || p === 2){ return "urgent" }
    if (p === 3 || p === 4){ return "normal" }
    return "low"

}

/**
 * 2.Test table with at least 12 cases
 */

const tests = [
    {
        name: "Ugrent Test",
        input: { id: 1, priority: 1 },
        expected: "urgent"
    
    },
    {
        name: " Normal Test",
        input: { id: 2, priority: 3 },
        expected: "normal"
    
    },
    {
        name: " Low Test",
        input: { id: 3, priority: 7 },
        expected: "low"
    
    },
    {
        name: " Negative test",
        input: { id: 3, priority: -1 },
        expected: "invalid"
    
    },
    {
        name: " String Not A Number Test",
        input: { id: 4, priority: "2" },
        expected: "invalid"
    
    },
    {
        name: " Float Number Test",
        input: { id: 4, priority: 2.5 },
        expected: "invalid"
    
    },
    {
        name: "Undefined Test",
        input: undefined,
        expected: "invalid"
    
    },
    {
        name: "Null Test",
        input: { id: 4, priority: null },
        expected: "invalid"
    
    },
    {
        name: "NaN Test (String)",
        input: { id: 4, priority: "abc" },
        expected: "invalid"
    
    },
    {
        name: "Boolean Test",
        input: { id: 4, priority: true },
        expected: "invalid"
    
    },
    {
        name: "Infinity Test",
        input: { id: 4, priority: Infinity },
        expected: "invalid"
    
    },
        {
        name: "Array Test",
        input: { id: 4, priority: [] },
        expected: "invalid"
    
    },
    {
        name: "0 Test",
        input: { id: 4, priority: 0 },
        expected: "invalid"
    
    },
    {
        name: "5 Priority Test",
        input: { id: 4, priority: 5 },
        expected: "low"
    
    },
    {
        name: "100 Priority Test",
        input: { id: 4, priority: 100 },
        expected: "low"
    
    },
    {
        name: "Literal NaN Priority Test",
        input: { id: 4, priority: NaN},
        expected: "invalid"
    
    },
    {
        name: "Null Test 2 Test",
        input: null,
        expected: "invalid"
    
    },
    {
        name: "No Priority Test",
        input:{ id: 4} ,
        expected: "invalid"
    
    },
    {
        name: "2 Boundary Priority Test",
        input:{ priority: 2 },
        expected: "urgent"
    
    },
    {
        name: "3 Boundary Priority Test",
        input:{ priority: 3 },
        expected: "normal"
    
    },
        {
        name: "4 Boundary Priority Test",
        input:{ priority: 4 },
        expected: "normal"
    
    },
    {
        name: "5 Boundary Priority Test",
        input:{ priority: 5 },
        expected: "low"
    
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
 * Expected Output:"urgent
 * Actual Output:"urgent
 * 
 * Test 2
 * Expected Output: normal
 * Actual Output: normal 
 * 
 * Test 3
 * Expected Output: low
 * Actual Output: low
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
 * Expected Output: invalid
 * Actual Output: invalid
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

