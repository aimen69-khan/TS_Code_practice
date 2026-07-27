// function add(a: number, b: number) {
//   return a + b;
// }

// function subt(a: number, b: number) {
//   return a - b;
// }

// function mult(a: number, b: number) {
//   return a * b;
// }

// function div(a: number, b: number) {
//   return a / b;
// }

// const validOperators = ["+", "-", "*", "/"];

// function isValidOperator(op: string | null): op is "+" | "-" | "*" | "/" {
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


// const calculateSum = (a: number, b: number): number => a + b;
// const calculateDifference = (a: number, b: number): number => a - b;
// const calculateProduct = (a: number, b: number): number => a * b;
// const calculateQuotient = (a: number, b: number): number => a / b;

// const num1Input = document.getElementById("num_1") as HTMLInputElement;
// const num2Input = document.getElementById("num_2") as HTMLInputElement;
// const operatorInput = document.getElementById("opre_1") as HTMLInputElement;
// const submitBtn = document.getElementById("btn") as HTMLButtonElement;

// submitBtn.addEventListener("click", () => {
//   const value1 = Number(num1Input.value);
//   const value2 = Number(num2Input.value);

//   const result = calculateSum(value1, value2);
//   console.log(result);
// });



// const obj: {
//   name: string;
//   id: number;
//   address?: string;
// } = {
//   name: "Ahmed",
//   id: 90,
// };




// type user = {
//   name: string;
//   id: number;
//   address: string;
//   isAlive?: boolean;
// };

// const obj_2: user = {
//   name: "Ahmed",
//   id: 778118,
//   address: "Karachi",
//   isAlive: true,
// };

// console.log(obj_2);



// interface userInfor_1{
//     name: string;
//     id: number;
//     address: string;
//     isAlive?: boolean;
//     gender?: string;
//     bike: string[];
// }


// interface userInfor_2{
//     name: string;
//     id: number;
//     address?: string;
//     isAlive?: boolean;
//     gender?: string;
//     youtube: string;
// }


// const ahmed: userInfor_1={
//     name: "Ahmed",
//     id: 778115,
//     address: "Karachi FOR NOW?",
//     isAlive: true,
//     gender: 'male',
//     bike: ['SP 70', 'HiSpeed 150', 'r3', 'cb650r', 'r6'];
// }

// const zain: userInfor_2={
//     name: 'Zain',
//     id: 568900,
//     gender: 'male',
//     youtube: 'Yes Have ONE!!'
// }

// console.log(ahmed);
// console.log(zain);




// class me{
//     public name:string;
//     public id:number
//     constructor(name:string, id:number){
//         this.name = name;
//         this.id = id;
//     }
//     work(){
//         return this.name +"Yes Working";
//     }
// }

// let new1 = new me('Ahmed', 12345);

// console.log(new1);


// type cat ={
//     name: string;
//     speed: number;
// }
// type dog={
//     name: string;
//     runningSpeed: number;
// }

// type convert = cat | dog;

// const animal:convert={
//     name: 'Ko',
//     speed: 90,
//     runningSpeed: 45,
// }



// type cat ={
//     name: string;
//     speed: number;
// }
// type dog={
//     name: string;
//     runningSpeed: number;
// }

// type convert = cat & dog;

// const animal:convert={
//     name: 'Ko',
//     speed: 90,
//     runningSpeed: 45,
// }




// type cat={
//     name: string;
//     runningSpeed: number;
// }

// type me={
//     name: string;
//     bikeSpeed: number;
// }

// type comben = cat & me;

// class the implements comben{
//     constructor(public name:string, public nameInclass:string, public id:number, public runningSpeed: number, public bikeSpeed: number){}
// }

// const create = new the('cat', 'ahmed', 90, 89, 88);

// console.log(create);



