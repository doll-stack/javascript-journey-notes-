// Object liteals

const user ={
    username: "dolly",
    loginCount: 10,
    signedIN: "true",

    getUserDetails: function (){
        console.log("got user deatils");
        
    }
}

console.log(user.username);
console.log(user.getUserDetails());



// constructor function (new keyword)
// all time it gives the new instance

const promiseOne = new Promise()
// new keyword help us to allow to make multiple instances though one object literals

function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn;

    return this
}

const userOne = new User("Dolly", 10, true)
const userTwo =  new User("Anushka", 1, true)
console.log(userOne);
console.log(userTwo);
