//  if statement
if(true){
    console.log("The condition is true");
}
// if-else statement
if(condition){

}//if "if block does not execute, then the else block will execute"
else{

}

// && operator :- both conditions must be true
// || operator :- at least one condition must be true

// ?? operator(nullish coalescing operator) :- if the left operand is null or undefined, it returns the right operand. Otherwise, it returns the left operand.
a = null ?? 10 // returns 10

// (Ternary operator)
// condition ? valueIfTrue : valueIfFalse
const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("Expensive") : console.log("Affordable")

// SWITCH CASE statement
// switch(key){
//     case value:
//         break;
//     case value:
//         break;
//     default:
//         break;
// }

const month = 2
switch(month){
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("February");
        break;
    case 3:
        console.log("March");
        break;
    default:
        console.log("Invalid month");
        break;
}