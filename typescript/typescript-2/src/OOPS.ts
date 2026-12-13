class ChaiOrder{
    name : string;
    price : number;



    // making a constructor // when a newChaiOrder is called to sabse phle yhi chalega 

    constructor(name:string, price:number){
        this.name = name; // object mein name = Masala daal diya 
        this.price = price // object mein price = 25 daal diya 
    }

    //Meathod---- // object ka kaam kya hoga 
    // object ke data ko use karke task perform karna 

    getbill():string{ 
        return `${this.name} chai cost is ${this.price}`
    }

}

const Order1 = new ChaiOrder("Masala Chai" , 25); // whne we write the new chaiOrder ek naya khali object ban gaya 
// and on that object the this points to 
// then the constructor set's those values to that object 

console.log(Order1.getbill());  // Order1 is a object where name and price is stored




// Acces Mofdifiers ----

class Bankaccount{
    public readonly Holdername : string
    private balance : number


    // constructor ----

    constructor(Holdername:string, balance:number){
        this.Holdername = Holdername;
        this.balance = balance
    }

    // meathod --

    public deposit(amount:number):void{
       if(amount>0){
        this.balance += amount
       }
    }
       

    public getBalance():number{
        return this.balance;

    }


}

const acc1 = new Bankaccount("Harsh", 1000000000000000)
acc1.deposit(500000)
const ans =acc1.getBalance()
console.log(ans);



// getters and setters ------

class Movie{
    private _ticketprice: number = 0;  // orignal value which is holding the price 


    get Price():number{
        return this._ticketprice
    }

    set Price(value:number){
        if(value<0){
            throw Error(`this is invalid`);
            
        }
        this._ticketprice = value;
    }
}

const  newMovie = new Movie();
newMovie.Price = -900;
console.log(newMovie.Price)