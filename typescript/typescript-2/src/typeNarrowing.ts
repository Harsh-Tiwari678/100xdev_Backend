function Coffe(kind:string | number){
    // type narrowing 
   if(typeof kind === 'string'){
    console.log(`Your ${kind} is preparing....`);
   }
   else{
      console.log(`Coffe Order number is ${kind} is preparing`)
   }
}

function serverCoffe(msg?:string){
    if(msg){
        return `${msg} this is your message`

    }
    return `You did not give any message`
}


// classes ---

class ColdCoffe{
    serve(){
        return `serving the cold coffe `
    }
}


class MatchaCoffe{

serve(){
        return `serving the Matcha coffe `
    }
}


function serve(coffe: ColdCoffe | MatchaCoffe){
    if(coffe instanceof ColdCoffe){
        return coffe.serve;
    }
}


// khudke types banana -------

type coffeorder= {
    type : string;
    sugar : number;
}


function isCoffeOrder(obj:any):obj is coffeorder{  // jo value retrun hogi confiremed tyoe coffeorder hi hoga 
return(
    typeof obj ==="object" &&
    obj!= null &&
    typeof obj.type === "string"&&
    typeof obj.sugar === "number"
)

}

// how to use it ---

function servecoffe(item:coffeorder|string){
    if(isCoffeOrder(item)){
        return `serving ${item.type} coffe with ${item.sugar} sugar`
    }

    return `serving custom chai ${item}`
}

// types jab hum khudke bnate hai to ham usme khudhke types bhi bna skate hai 

type ColdCoffee  = {type : "Cold" , sugarlevel  : "number"}  // here the outer type is the keyword and the inner type is a varible and we can give it any value 
type StawCofeee = {type : "starw" , sugarlevel  : "number"}
type  HotCofeee = {type : "hot" , sugarlevel  : "number"}


// we can assign these types also to another tyoe 

type coffee = ColdCoffee | StawCofeee | HotCofeee

function makecoffe(order:coffee){
    switch(order.type){
        case "Cold":
            return `the cold coffe is ready`
    }
      switch(order.type){
        case "hot":
            return `the hot  coffe is ready`
    }
      switch(order.type){
        case "starw":
            return `the straw coffe is ready`
    }
}

