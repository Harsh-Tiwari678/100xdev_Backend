const Orders = ['10','12','45','28'];

let currecntOrder : string | undefined ; // here err came if we dont use undefined becaus we just initialised it and not assing it any value 
for(let order of  Orders){  // in the for loop there is a possiblity that the order can stay empty so when we try to console it then it wil print undenfined which is not valid for string 
if (order == '45'){
 currecntOrder = order;
 break;
}
}
console.log(currecntOrder)


// union (|)

const subs: number| string = '1M';
console.log(subs)



// when object are in union (more that one objects )---
// and they have a common feild like status etc...
// then by applying if , switch the ts will knwo that which object is active ---
// eg-.

// type email  = {
//     status : "loading email",
//     email : string
// }

// type phone =  {
//     status : "loading phone",
//     phone : number
// }

// function getUser(details : email | phone){
// if(details.status === "loading email"){
//     return`the emails are loading `
// }
//  return `the phone number is loading`
// }




// now if there is nothing common in objects ---

type email  = {
    email : string
}

type phone =  {
    phone : number
}

function getUser(details : email | phone){
if("email" in details){
    return`the emails are loading `
}
 return `the phone number is loading`
}