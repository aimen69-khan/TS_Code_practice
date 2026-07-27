// function add(a, b) {
//   return a + b;
// }

// function subt(a, b) {
//   return a - b;
// }

// function mult(a, b) {
//   return a * b;
// }

// function div(a, b) {
//   return a / b;
// }

// const validOperators = ["+", "-", "*", "/"];

// function isValidOperator(op) {
//   return op !== null && validOperators.includes(op);
// }

// let rawInput1 = prompt("Enter A Number");
// let rawInput2 = prompt("Enter another Number!");
// let operator = prompt("Enter An operator (+, -, *, /)");

// while (
//   !isValidOperator(operator) ||
//   isNaN(Number(rawInput1)) ||
//   isNaN(Number(rawInput2))
// ) {
//   alert("Invalid input! Please try again.");
//   rawInput1 = prompt("Try Again: Enter First Number");
//   rawInput2 = prompt("Try Again: Enter Second Number");
//   operator = prompt("Try Again: Enter Operator (+, -, *, /)");
// }

// const userInput = Number(rawInput1);
// const userInput2 = Number(rawInput2);

// if (operator === "+") {
//   console.log(add(userInput, userInput2));
// } else if (operator === "-") {
//   console.log(subt(userInput, userInput2));
// } else if (operator === "*") {
//   console.log(mult(userInput, userInput2));
// } else if (operator === "/") {
//   console.log(div(userInput, userInput2));
// }

// const calculateSum = (a, b) => a + b;
// const calculateDifference = (a, b) => a - b;
// const calculateProduct = (a, b) => a * b;
// const calculateQuotient = (a, b) => a / b;

// const num1Input = document.getElementById("num_1");
// const num2Input = document.getElementById("num_2");
// const operatorInput = document.getElementById("opre_1");
// const submitBtn = document.getElementById("btn");

// submitBtn.addEventListener("click", () => {
//   const value1 = Number(num1Input.value);
//   const value2 = Number(num2Input.value);
//   const operator = operatorInput.value;

//   let result;

//   if (operator === "+") {
//     result = calculateSum(value1, value2);
//   } else if (operator === "-") {
//     result = calculateDifference(value1, value2);
//   } else if (operator === "*") {
//     result = calculateProduct(value1, value2);
//   } else if (operator === "/") {
//     result = calculateQuotient(value1, value2);
//   } else {
//     result = "Invalid Operator";
//   }

//   console.log(result);
// });

// const obj = {
//   name: "Ahmed",
//   id: 90,
// };

// const obj_2 = {
//   name: "Ahmed",
//   id: 778118,
//   address: "Karachi",
//   isAlive: true,
// };

// console.log(obj_2);



// const ahmed = {
//     name: "Ahmed",
//     id: 778115,
//     address: "Karachi FOR NOW?",
//     isAlive: true,
//     gender: "male",
//     bike: ["SP 70", "HiSpeed 150", "r3", "cb650r", "r6"]
// };

// const zain = {
//     name: "Zain",
//     id: 568900,
//     gender: "male",
//     youtube: "Yes Have ONE!!"
// };

// console.log(ahmed);
// console.log(zain);

// class me {
//     constructor(name, id) {
//         this.name = name;
//         this.id = id;
//     }

//     work() {
//         return this.name + "Yes Working";
//     }
// }

// let new1 = new me("Ahmed", 12345);

// console.log(new1);

// const animal = {
//     name: "Ko",
//     speed: 90,
//     runningSpeed: 45
// };

// console.log(animal);

// const animal2 = {
//     name: "Ko",
//     speed: 90,
//     runningSpeed: 45
// };

// console.log(animal2);

// class the {
//     constructor(name, nameInclass, id, runningSpeed, bikeSpeed) {
//         this.name = name;
//         this.nameInclass = nameInclass;
//         this.id = id;
//         this.runningSpeed = runningSpeed;
//         this.bikeSpeed = bikeSpeed;
//     }
// }

// const create = new the("cat", "ahmed", 90, 89, 88);

// console.log(create);