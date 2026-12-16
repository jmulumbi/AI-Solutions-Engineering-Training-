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