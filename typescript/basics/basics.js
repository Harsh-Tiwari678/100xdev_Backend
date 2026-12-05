// a basic function in js --

function greets(name){
    return "Hello ,  " , name;
}

console.log(greets("Harsh"))  // works fine 
console.log(greets(true)) // this should not be there 



// in ts ---

// function greet(name:String):String{
//     return "Hello , " , name;
// }

// console.log(greet("Harsh"))
// console.log(greet(45))  // will not work in the ts code 

