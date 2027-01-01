type ChaiOrder =  {
    type :  string,
    sugar : number,
    strong : boolean
}


function makechai(order:ChaiOrder){
    console.log(order)
}


function serveChai(order:ChaiOrder){
    console.log(order)
}


interface Tearecipe  {
    milk : number,
    water : number
}


interface cupsize {
    size : 'large' | 'small'
}


class chai implements cupsize{
    size : 'large' | 'small'   = "large"
}


