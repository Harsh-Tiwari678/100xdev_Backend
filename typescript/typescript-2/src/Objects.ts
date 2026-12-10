// const chai = {
//     name : "Masala",
//     price : 20,
//     isHot  : true
// }  // a object in ts 



// let chai :  {  // chai naam ka object kya hold karega 
//     name : string,
//     price  : number
// }

// chai =  {  // object mein value assing krdi 
//     name  : "Masala",
//     price : 20
// }


// upar wala example ek hi line mein -----

let chai : {name : string , price : number} = {
    name : "Masaala",
    price : 34
}


function order(order:{name : string , price : number}){
    console.log(`order ${order.name}chai and the price is ${order.price} rs`)
}

order({name:"Masala" , price:23})


// type alias ya interface se define krna -------

interface School {
    name : string,
    adreess : string,
    pin : number
}

const FindSchool : School ={
  name : "Brilliant Public School",
  adreess  : "Shankar Vihar Colony",
  pin : 202001,
  
}

function findSchool(school : School){
    console.log(`the name of school is ${school.name} `)
}
findSchool(FindSchool);


