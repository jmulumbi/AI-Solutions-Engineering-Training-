//1. Rewrite classifyTicket(ticket) to take one ticket and return "urgent", "normal", "low" or "invalid".
function classifyTicket(tickets){
   if (!tickets || !typeof tickets === "object"){
      return 'Invalid Object For Function'
   }

   const p = tickets.priority

    if (!Number.isInteger(p)|| p <= 0 ) { return "Invalid Ticket" }
    if (p === 1 || p === 2){ return "Urgent" }
    if (p === 3 || p === 4){ return "Normal" }
    return "Low"

}

/**
 * 2.Test table with at least 12 cases
 * console.log(classifyTicket({ id: 1, priority: 1 })) //"Urgent"
 * console.log(classifyTicket({ id: 2, priority: 3 }))  //"Normal"
 * console.log(classifyTicket({ id: 3, priority: 7 }) ) //"Low"
 * console.log(classifyTicket({ id: 4, priority: "2" })) // "Invalid" (string not a number)
 * console.log(classifyTicket({ id: 5, priority: 1.5 })) //"Invalid" (Float Decsion)
 * console.log(classifyTicket(undefined))
 */

const tests = [
    {
        name: "Ugrent Test",
        input: classifyTicket({ id: 1, priority: 1 }),
        expected: "Urgent"
    
    }
]

for (let x = 0; x < tests.length; x++){
  var actualResults = classifyTicket(tests[x].input)
  if ( actualResults === tests[x].expected ){
    console.log(`${tests[x].name} passed`)
  }
  else {console.log(`${tests[x].name}Test Failed\nYour Input:\n${actualResults}\nExpected Output\n${tests[x].expected}`)}

}