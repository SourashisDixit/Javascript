// function add(){
//     let a=7,b=9;
//     console.log("Addition : "+(a+b));
// }
// add();

// Function Expression
// let  a=function add(x,y){
// console.log(x+y);
// }
// a(10,30);


// var name1="this is var keyword";
// let a=function add(x,y){
//     var name1="inside function";
//     console.log(name1);

// }
// a(2,4);

//Anonymous : In Anonymous Function there is no function name .. this is called anonymous function.
// (function(){
//     console.log("anonymous");
// }())

//Arrow Function
// let data1=function(w,x,y,z){
//     console.log("this is a normal function");
//     console.log(arguments);
// }
// data1("a","b","c","d");

// let data=(a,b,c,d)=>{
//     console.log("this is a arrow function");
//     //console.log(arguments);
// }
// data(10,20,30,40);

// let arrow=()=>{
//     console.log(this);
// }
// let a=function add(){
//     console.log(this);
// }
// a();

// let arrow=(a,b)=>{
//     return (a+b);
// }
// console.log(arrow(10,20));

// let arrow=(a,b)=>(a+b);

// console.log(arrow(10,20));
//implicit rerurn single return:
let arrow=a=>a+20;//if we have to single values no need for parameter.
console.log(arrow(10))

