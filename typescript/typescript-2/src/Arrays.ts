const coffeFlavaours:string[] = ["brew" , "Arabica", "Expresso"];
const coffePrice:number[] = [20,50,35];

// another way to create an array ---

const penPrices : Array<number> = [20.35,50]


type Chai = {
    name: string,
    price : number,
}

const Order:Chai[]   = [{
    name  :  "Masala",
    price : 25
}]


// read only arrays -----


const Phones: readonly string[] = ["Motorola", "Apple", "Vivo"]


//multidumentional array -------


const numbers : number [][] =[
    [1,2,3,4,5],
    [2,3,4,5,67]
]

console.log(numbers);