const coding = ["JavaScript", "Python", "Java", "C++", "Ruby", "Go"];
const value = coding.forEach((item) => {
    // console.log(item); 
    return item;
})
// forEach() method does not return anything, it just executes the function for each element in the array. 

const num = [1,2,3,4,5,6,7,8,9,10];
const newNum = num.filter((item) => {
    return item > 4
});
console.log(newNum); 
// filter() method is used to create a new array which fullfils the condition

// map() method is return all the elements of the array after performing some operation on them.

const number = [1,2,3,4,5,6,7,8,9,10];
const newNumber = number.map((num) => {
    if (num % 2 == 0) {
        return num;
    }
});
console.log(newNumber);

// chainning is udsed to apply multiple methods on an array in a single line of code.


// reduce() method 
const myNum = [1,2,3];
const sum = myNum.reduce((accumulator, currentValue) => {
    console.log(`Accumulator: ${accumulator}, Current Value: ${currentValue}`);
    return accumulator + currentValue;
}, 0);
console.log(sum);