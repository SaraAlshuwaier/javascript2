// let triangle = "";
// for (let i = 1; i <= 5; i++){
//     triangle += "*".repeat(i) + "\n";
// }
// console.log(triangle);

// let user = {
//     age: 20,
// };

// console.log(user);

// user.age = 38;
// user["country"] = "Egypt";

// console.log(user);

// console.log(this);
// console.log(this === window);

// myVar = 100;

// console.log(window.myVar);
// console.log(this.myVar);

// function sayHello() {
//     console.log(this);
//     return this;
// }
// sayHello();

// console.log(sayHello() === window);

// document.getElementById("cl").onclick = function() {
//     console.log(this);
// };


// let a = 1;
// let b = 2;
// let c = 3;
// let d = 4;


// let  myFriends = ["Ahmed","Sayed","Ali","Maysa"];

// let [a,b,c,d,e]= myFriends;

// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);

// let  myFriends = ["Ahmed","Sayed","Ali",["Shady","Amr",["Mohamed","Gamal"]]];

// let [, , ,[a, , [, b]]] = myFriends;

// console.log(myFriends[3][0]);
// console.log(myFriends[3][2][1]);

// console.log(a);
// console.log(b);



// let book = "Video";
// let Video = "Book";

// // let stash = book;

// // book = Video;

// // Video = stash;

// [book, Video] = [Video, book]; 

// console.log(book);
// console.log(Video);



// const user = {
//     theName:"Sara",
//     theAge: 21,
//     skills: ["HTML","CSS","JavaScript"],
//     addresses: {
//         egypt:"Cairo",
//         ksa:"Riyadh",
//     },
// };

// const {theName: n, theAge: a, skills: [one, two, three], addresses:{ksa: k}} = user;
//  console.log(`Your Name is: ${n}`);
//  console.log(`Your Age is: ${a}`);
//  console.log(`Your Skills is: ${one},${two},${three}`);
//  console.log(`You Live in: ${k}`);


// let chosen = 0;

// let myFriends = [
//   { title: "Osama", age: 39, available: true, skills: ["HTML", "CSS"] },
//   { title: "Ahmed", age: 25, available: false, skills: ["Python", "Django"] },
//   { title: "Sayed", age: 33, available: true, skills: ["PHP", "Laravel"] },
// ];

// let { title, age, available, skills } = myFriends[chosen];

// // Output
// console.log(title);
// console.log(age);
// console.log(available ? "Available" : "Not Available");
// console.log(skills[skills.length - 1]); // last skill

// let numbers = [1, 2, 3];
// let doubled = numbers.map(function(num) {
//   return num * 2;
// });
// console.log(doubled); // [2, 4, 6]


// function outer() {
//   let count = 0;
//   return function inner() {
//     count++;
//     console.log(count);
//   };
// }

// let counter = outer();
// counter(); // 1
// counter(); // 2

// let nums = [1, 2, 3, 4];
// let even = nums.filter(n => n % 2 === 0);
// console.log(even); // [2, 4]


// let num = [1, 2, 3, 4];
// let squared = num.map(n => n * n);
// console.log(squared); // [1, 4, 9, 16]


// let numbers = [1,2,3,4];

// let squared = numbers.map(n => n*n);
// console.log(numbers); 
// console.log(squared);

// function filterNegatives(arr) {
//   return arr.filter(n => n >= 0);
// }

// console.log(filterNegatives([-2, 5, -1, 0, 3])); // [5, 0, 3]

const transactions = [
  { type: "credit", amount: 100 },
  { type: "credit", amount: 200 },
  { type: "debit", amount: 50 },
  { type: "debit", amount: 500 },
  { type: "credit", amount: 120 },
  { type: "debit", amount: 50 },
];

const result = transactions
  .map(t => t.amount)
  .filter(amount => amount % 3 !== 0)
  .map(amount => amount * 5);

console.log(result); // [500, 1000, 250, 2500, 250]



const totalAmount = transactions.reduce((accumulator, transaction) => {
    return accumulator + transaction.amount;
}, 0);

console.log(totalAmount); // 1020


const totalCredit = transactions.reduce((acc, transaction) => {
    if (transaction.type === "credit") {
        return acc + transaction.amount;
    }
    return acc;
}, 0);

console.log(totalCredit); // 420

