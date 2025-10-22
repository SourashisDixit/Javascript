
// What is var?

// It’s the old keyword to declare variables in JavaScript.

// Scope: function-scoped (available throughout the function, not limited to { } blocks).

// You can re-declare and re-assign it.

var a=10;
console.log(a);
var a=90;
console.log(a)
{
    var b=89;
}
console.log(b);
b=20;
console.log(b);


function add(){
var c=100;
console.log(c);

}
add();
console.log(c)