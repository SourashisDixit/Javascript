// function dance(v1){
//     console.log(`${v1} naach raha hai`);
    
// }
// dance("ghoda")
// dance("hirren")

// function abcd(a,b,c,d,...val){
// console.log(a,b,c,d,val);

// }
// abcd(1,2,3,4,5,6)

//First class function
// function abcd(val){
//     val();
// }
// abcd(function() {
//     console.log("hello");
    
// });

//HOF
// function abcd(){
// return function(){
//     console.log("Sourashis");
    
// }
// }
// abcd()()


//Pure and Impure Function
// let a =1;
// function abcd(){
//     console.log("hello");//pure function 
    
// }abcd();

// function hoi(){
//     a++;
//    console.log(a);//impure function
    
// }
// hoi()

//closure
// function abcd(){
//     let a=12;
//     return function(){
//         console.log(a);
        
//     }
// }
// abcd()()

//immediate involed function
// (function(){
//     console.log("hello");
    
// })();


//hoisting function decalration and defination


abcd();
var abcd=function(){
    console.log("hey hey ");
    
}