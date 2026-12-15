"use strict"; // treat all js code as newwer  version
//  alert(3+3) // we are using nodejs not browser
// code readability is important
let name = "Dolly" // string data type
let age = 18 // number data type
let isLoggedin = true // boolean data type (true/false)
let address = null // null data type (empty)
let city // undefined data type 
// null ek object hai

//*********************************Classification of Data Types**************************//
// 1. Primitive data types:- (string, number, boolean, null, undefined, symbol) call by value
// 2. Reference (non-primitive) data types:- (array, object, function)

//*********************************Memory**************************//

// stack memory:- (primitive data types) small size, fixed size, faster access
                //  copy of data is stored in stack memory
// heap memory:- (reference data types) large size, dynamic size, slower access
                //  actual data is stored in heap memory
// *********************************String**************************//
// string is a collection of characters
// it is immutable (cannot be changed)
// it is a primitive data type
// it is a reference data type (object) in js
// it is ordered collection of characters
console.log(`my name is ${name} and my age is ${age} and my address is ${address} and my city is ${city}`)
const myname = new String("Dolly Trivedi")
console.log(myname.length)//function in string class
