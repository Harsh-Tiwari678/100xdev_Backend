// numeric enums ---

enum Direction{
    UP,   // NO VALUE GIVEN SO IT WILL BE O
    DOWN, // 1
    LEFT, //2
    RIGHT //3
}

const ans : Direction = Direction.LEFT
console.log(ans);


// string enums ----

enum OrderStatus{
    PENDING = "Pending",
    READY = "Ready",
    CANCELLED = "Cancelled",
    PREAPRING  = "Preparing"

}

function Order(order:OrderStatus){
    if(order===OrderStatus.READY){
        console.log(`Serving the Order`)
    }
    else if (order===OrderStatus.CANCELLED){
        console.log(`Order is Cancelled pls order again`)
    }

    return `The order status is ${order}`
}

const anss  = Order(OrderStatus.PENDING)
console.log(anss)