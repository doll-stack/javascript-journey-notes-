 const user= {
    username: "dolly",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username} welcome to website!`)//this is used to access the properties of the object
    }
 }
user.welcomeMessage()
user.username = "ashu"
user.welcomeMessage()
console.log(this)//node m empty object aata h & browser m window object aata h

// ++++++++++++++++++++++++++++++arrow function+++++++++++++++++++++++++++++
function chai(){
    let username = "dolly";
    console.log(this.username);
}// function m this ko access nahi kr sakte h vo sirf object ke andar hi access hota h
chai()

const chaiArrow = () => {
    let username = "dolly";
    console.log(this);
}
// 
// Regular function
const calc = function(a, b) {
  return a + b;
};

// Arrow function is shorter form to represent the function
const add = (a, b) => a + b;