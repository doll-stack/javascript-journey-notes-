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

*/