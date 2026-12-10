//

let GoldPrices : [string, number]

GoldPrices = ["Harsh", 10000000];

let userinfo : [string, number , boolean?]
userinfo = ["Harsh" , 123456]


// named tuple ---

const namedTuple : [name:string , Phoneno: number] = ["Harsh" , 123456]


const tea : [string  , string , ...string[]]  = [
    "Harsh",
    "2 cups of tealeaves and sugar",
    "Masala Tea"
]

tea.push("Aadi");
console.log(tea)
