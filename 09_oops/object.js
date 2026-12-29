function createUser(username, score){
    this.username=username;
    this.score=score
}
createUser.prototype.incrrment = function(){
    this.score++
}

createUser.prototype.print = function(){
    console.log(`Username is ${this.username} & the score is ${this.score}`)
}

const hello = new createUser('hello', 50)
const hnji = new createUser('hnji', 80)

hnji.print()




/*
here's what happens behind the scenes when the new keyword is used:
 
A new object is created: The new keyword initiates the creation of a new JS object.

A prototype is linked: The newly created object gets linked to the prototype property of the constructor function. This means that it has access to properties & methods defined on constructor's prototype.

The Constructor is called: The constructor function is called with specificed arguments & this is bound to the newly created object. IF no explicit return value is specified from the constructor, JS assumes this, the newly created object, to be the intended return value.

The new object is returned: After constructor function is called, if ot doesn't returns a non-primitive value then the newly created object is returned.
*/