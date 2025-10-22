// ===== Script Scope (let, const) =====
let scriptLet = "I am in script scope (let)";
const scriptConst = "I am in script scope (const)";

// ===== Global Scope (var) =====
var globalVar = "I am in global scope (var)";

console.log("Accessing Script Scope:");
console.log(scriptLet);      // ✅ works
console.log(scriptConst);    // ✅ works
console.log(window.scriptLet);   // ❌ undefined
console.log(window.scriptConst); // ❌ undefined
console.log(window.globalVar);   // ✅ works (attached to window)


// ===== Function Scope =====
function testFunctionScope() {
  var funcVar = "I am var inside function";
  let funcLet = "I am let inside function";
  const funcConst = "I am const inside function";

  console.log("Inside Function:");
  console.log(funcVar);   // ✅ works
  console.log(funcLet);   // ✅ works
  console.log(funcConst); // ✅ works
}

testFunctionScope();

// Outside function
// console.log(funcVar);   // ❌ ReferenceError
// console.log(funcLet);   // ❌ ReferenceError
// console.log(funcConst); // ❌ ReferenceError


// ===== Block Scope =====
{
  let blockLet = "I am let inside block";
  const blockConst = "I am const inside block";
  var blockVar = "I am var inside block"; // ⚠️ var ignores block scope

  console.log("Inside Block:");
  console.log(blockLet);   // ✅ works
  console.log(blockConst); // ✅ works
  console.log(blockVar);   // ✅ works
}

// Outside block
// console.log(blockLet);   // ❌ ReferenceError
// console.log(blockConst); // ❌ ReferenceError
console.log(blockVar);      // ✅ works, because var ignores block scope





// Script Scope (let, const) → visible across the file, not on window.

// Global Scope (var) → visible everywhere and attached to window.

// Function Scope (var, let, const) → only inside that function.

// Block Scope (let, const) → only inside { }; but var leaks out.