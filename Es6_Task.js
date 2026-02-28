/*
? Qs: 1
Primitive এবং Non-Primitive data type আলাদা করে চিহ্নিত করো।

const a = 10;
const b = "Hello";
const c = true;
const d = null;
const e = undefined;
const f = [1, 2, 3];
const g = { name: "Shakibul" };

 কোনগুলো primitive?
 কোনগুলো non-primitive?
*/
// Ans:
// primitive
const a = 10;
const b = "Hello";
const c = true;
const d = null;
const e = undefined;

// non-Primitive
const f = [1, 2, 3];
const g = { name: "Shakibul" };

/*
? Qs: 2
নিচের কোডের output কী হবে এবং কেন হবে?

let x;
console.log(x);

 undefined কেন আসে explain করো।
*/

// Ans:
let x;
console.log(x); // variable ar value set kora nei er jonno undefined

/*
? Qs: 3
নিচের মানগুলো থেকে কোনগুলো truthy আর কোনগুলো falsy?

0
1
""
"Hello"
null
undefined
[]
{}
false

 আলাদা করে লিখো।
*/

// Ans:
// truthy
(1, "Hello", [], {});

// Alwyes falsy
(0, "", null, undefined, false);

/*
? Qs: 4
নিচের কোডের output কী হবে?

implicit conversion explain করো।
*/

// Ans:
console.log(5 == "5"); // true
console.log(5 === "5"); // false
console.log(false == 0); // true
console.log(false === 0); // false

/*
? Qs: 5
নিচের কোডে error হবে কিনা? হলে কেন?

block scope explain করো।
*/

{
  let a = 10;
}
console.log(a);
// Ans:
// block scope er bahire theke value access kora jay

/*
? Qs: 6
Closure কীভাবে কাজ করে নিচের উদাহরণ দিয়ে explain করো।

Output কী হবে? কেন?
*/
function counter() {
  let count = 0; // inishile man 0
  return function () {
    count++; // count protibar 1 kore Plus korbe
    console.log(count);
  };
}

const result = counter();
result(); // 1
result(); // 2
result(); // 3
result(); // 4

// Ans:
// joto bar variable er nam ke call kora hobe toto bar 1 kore value barbe
/*
? Qs: 7
Callback function ব্যবহার করে এমন একটি function বানাও যেখানে একটি function আরেকটি function কে parameter হিসেবে নেয়।

 Example: greet("Rahim", callbackFunction)
*/

// Ans:

function greet(naem, callbackFunction) {
  console.log("Rahim " + naem);
  callbackFunction();
}
function bye() {
  console.log("Hey Dev Call Back");
}
greet("Rahim", bye);

/*
? Qs: 8
Pass by value এবং pass by reference নিচের উদাহরণ দিয়ে explain করো।

এবং;

দুইটার output explain করো।
*/
// Ans:
let num = 10;
function changeValue(x) {
  x = 20;
}
changeValue(num); // nam er value copy hoy and function er vitore dhuke
console.log(num); // variable er name change hoy na

let obj = { name: "Rahim" };
function changeName(o) {
  o.name = "Karim";
}
changeName(obj); // Object er value function er vitore jay
console.log(obj.name); // Object name change hoye jay

/*
? Qs: 9
map ব্যবহার করে নিচের array থেকে সব সংখ্যাকে double করো।

Output হবে: [4, 8, 12, 16]
*/

// Ans:
const numbers = [2, 4, 6, 8];
const number = numbers.map((num) => num * 2);
console.log(number);

/*
? Qs: 10
filter, find এবং reduce ব্যবহার করে নিচের কাজগুলো করো।

১. ১০,০০০ টাকার বেশি product filter করো
২. price 3000 এমন product খুঁজে বের করো
৩. সব product এর total price বের করো
*/

// Ans:
const products = [
  { name: "Mobile", price: 20000 },
  { name: "Laptop", price: 50000 },
  { name: "Watch", price: 3000 },
];

const product = products.filter((prd) => prd.price > 10000);
console.log(product);

// find er kaj holo item theke aktak element khuje ber kora
const price = products.find((ch) => ch.price == 3000);
console.log(price);

const totalPrice = products.reduce((ttl, it) => ttl + it.price, 0);
console.log(totalPrice);
