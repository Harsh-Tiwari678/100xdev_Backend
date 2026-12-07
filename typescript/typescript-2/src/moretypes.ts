let response: any = '42';
let numericlength:number = (response as string).length; // forcefullt ype assertion 

type Book = {
name : string
}


let bookstring = '{"name": "48 laws of power"}';
let bookObject = JSON.parse(bookstring)as Book // orce full tyoe assertion 

console.log(bookObject.name);


const inputelement  = document.getElementById("username") as HTMLInputElement



// unknown vs any

let value : any ;

value = "harsh";
value = [1,2,3,4,5]
value = 2.5;
value.toUppercase();  // error aana chaiye but nhi aayega 



let newValue : unknown

newValue = "harsh";
newValue= [1,2,3,4,5]
newValue= 2.5;
if(typeof newValue==="string"){  // TYPE GUARDS
newValue.toUpperCase();
}


type Role = "admin" | "user" | "superadmin"

function Redirectedto(role:Role):void{  // void ka means hai mein parwah nhi karta hu kya return hoga
    if(role==="user"){
        console.log("redirected to user dashboard")
        return;
    }

     if(role==="admin"){
        console.log("redirected to admin dashboard")
        return;
    }

role;  // data tyoe is never bcs all the cases are handled and if any case is not handlet that will shoe when hover 
 
}



// function that never return ---

function neverReturn():never{
 while(true){
    
 }
}