// for of loop
const fruits_arr = ['apple', 'banana', 'orange'];
for(const fruit of fruits_arr){
    console.log(fruit);
}

// for each loop
fruits_arr.forEach((fruit, index) => {
    console.log(fruit, index);
}); 

const myCoding = [
    { 
        language: 'JavaScript', level: 'Intermediate' 
    },
    { 
        language: 'Python', level: 'Beginner' 
    },
    {
        language: 'Java', level: 'Advanced' 
    },
]
myCoding.forEach((item) => {
    console.log(item.language, item.level);
});


// Maps
const map = new Map();// key value pair
map.set('name', 'Dolly');
map.set('age', 19);
map.set('city', 'Indore');

console.log(map);

for(const [key, value] of map){
    console.log(key, ':-' ,value);
}

// for in loop
const person = [1,2,3,4,5];

for(const key in person){
    console.log(key);
}
// for in loop is used to iterate objects & array but it will return the index of the array not the value of the array
