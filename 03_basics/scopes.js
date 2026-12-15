let a = 500
// curly braces are scope in programming
if(true){
    let a = 50
    console.log("Inner: " + a)
} 
console.log("Outer: " + a)

// +++++++++++++++++++hoisting++++++++++++++++++
one(5)
function one(num){
    return num
}
two(5) // ye error dega kyuki function expression me hoisting nahi hoti
const two = function two(num){
    return num
}

 