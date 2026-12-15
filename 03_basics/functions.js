function myName(){
    console.log("D")
    console.log("O")
    console.log("L")
    console.log("L")
    console.log("Y")
}
myName()

function add(num1, num2){//parameters
    console.log(num1 + num2)//sirf print karta h kuch value return nahi karta
}

function add1(num1, num2){//parameters
    return num1 + num2 //return value ko store karne ke liye use hota h
}
r = add1(29,1)
console.log(r)

add(29,1)//arguments

// function ke andar rest operator kyse pass hota h 

function CalculateValues(...num1){
    return num1
}
console.log(CalculateValues(1,2,3,4,5,6,7,8,9))

// object in function

const user={
    name: "Dolly",
    price: 1000
}

function object(anyObject){
    console.log(`name is ${anyObject.name} and price is ${anyObject.price}`)
} 
object(user)

// array in function

array = [1,2,3,4,5]
function my_array(array){
    return array[2]
}
console.log(my_array(array))

