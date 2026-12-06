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


function isCoffeOrder(obj:any):obj is coffeorder{  // jo value retrun hogi confiremed tyoe chaiorder hi hoga 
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



