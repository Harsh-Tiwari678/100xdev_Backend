const Orders = ['10','12','45','28'];

let currecntOrder : string | undefined; 
for(let order of  Orders){
if (order == '45'){
 currecntOrder = order;
 break;
}
}
console.log(currecntOrder)


// union (|)

const subs: number| string = '1M';
console.log(subs)