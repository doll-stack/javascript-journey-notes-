// Singleton -> only one instance of a class can be created. It is used to control access to some shared resource, such as a database or a file. The singleton pattern ensures that there is only one instance of the class and provides a global point of access to that instance.//
// Object.create() 
const user = new Object() 
user.Id = "AB789"
user.name = "Dolly Trivedi"
user.isloggedIn = true


// Object Literals
const JsUser = {
    name: "Dolly Trivedi",
    age: 19,
    location: "India",
    email: "dollytrivedi108@gmail.com",
}
console.log(JsUser.name) 
console.log(JsUser["name"])

// combining the objects 
const obj1 = {1:"a", 2:"b"}
const obj2 = {3:"c", 4:"d"}
const combinedObj = {...obj1, ...obj2}


// Destructuring of objects
const course = {
    courseName: "JavaScript",
    price: 999,
    courseInstructor: "Dolly",
}
const {courseInstructor: instructor}=course
// console.log(courseInstructor) // Dolly 
console.log(instructor) // Dolly 