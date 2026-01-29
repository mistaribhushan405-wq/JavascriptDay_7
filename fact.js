
//USING FOR LOOP
function factorial(n) {
  if (n < 0) {
    console.log("Not a valid number");
  }

  let fact = 1;
  for (let i = 1; i <= n; i++) {
    fact = fact * i;
  }
  return fact;
}
console.log(factorial(5));

//USING REDUCE
let a = 6;
function factorial(number) {
  let arr = Array.from(Array(number + 1).keys());
  let c = arr.slice(1,).reduce((a, b) => {
    return a * b;
  });
  return c;
}
console.log(factorial(a));
