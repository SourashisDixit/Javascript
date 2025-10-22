//Higher Order Function
//Callback function

let add=(a,b)=>a+b;//callbackFunction
let sub=(a,b)=>a-b;//callback function

let calculator=(x,y,z)=>{//Higher order Function
return x(y,z);

}
console.log(calculator(add,10,30));
console.log(calculator(sub,50,30));
console.log(calculator((a,b)=>{return a*b},10,20));



