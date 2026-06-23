let employee = {
    name: prompt("Enter Employee Name"),
    age: Number(prompt("Enter Employee Age")),
    department: prompt("Enter Employee Department"),
    salary: Number(prompt("Enter Employee Salary"))
};

if (employee.salary > 30000) {
    console.log("Eligible for Bonus");
} 
else {
    console.log("Not Eligible");
}

console.log("Employee Details");
console.log("Name : " + employee.name);
console.log("Age : " + employee.age);
console.log("Department : " + employee.department);
console.log("Salary : " + employee.salary);

//task2

let productName = "Laptop";
let productPrice = 60000;
let quantity = 1;
let totalBill = productPrice * quantity;
let finalAmount;

if (totalBill > 5000) {
    let discount = totalBill * 10 / 100;
    finalAmount = totalBill - discount;
}
else {
    finalAmount = totalBill;
}
console.log("Product Name : " + productName);
console.log("Product Price : " + productPrice);
console.log("Quantity : " + quantity);
console.log("Total Bill : " + totalBill);
console.log("Final Amount : " + finalAmount);


//task 3

let studentname="Bhargav";
let marks=80;

if(marks>=90){
    console.log("Grade A");
}
else if(marks>=75){
    console.log("Grade B");
}
else if(marks>=50){
    console.log("Grade c");
}
else{
    console.log("fail");
}


//task-4

let username="Bhargav";
let accountbalance = 50000;
let withdrawlamount = 10000;

if(withdrawlamount<=accountbalance){
    console.log("Transaction Sucesssfull");
}
else{
    console.log("Insufficient balance");
}

//task-5

let Username = "admin";
let Password = "12345";

let enteredusername=prompt("enter username");
let enteredpassword=prompt("enter password");

if(enteredusername==Username &&enteredpassword==Password){
    console.log("Login Successful");
}
else{
    console.log("Invalid username or password");
}

//task-6

let item = ["Apple","Banana","orange","Guava","Lemon","Pineapple","Pomegranate","kiwi"];
console.log("first item:" + item[0]);
console.log("last item:" + item[item.length-1]);
console.log("total number of items:" +item.length);

console.log("All food items")
for (let a of item){
    console.log(a)
}

//task-7
let Employee = {
    name: "Bhargav",
    age: 22,
    department: "IT",
    salary: 35000,
    experience: "2 Years"
};
console.log("key and value:");
for (let a in Employee) {
    console.log(a,Employee[a]);
}

//task8
let signalColor = prompt("Enter Signal Color");
switch(signalColor) {

    case "Red": console.log("Stop");break;
    case "Yellow":console.log("Ready");break;
    case "Green":console.log("Go");break;
    default:console.log("Invalid Signal");
}

//task9

let userage=26;

if(userage>=0 && userage<=12){
    console.log("child");
}
else if(userage>=13 && userage<=19){
    console.log("Teenager");
}
else if(userage>=20 && userage<=59){
    console.log("Adult");
}
else if(userage>=60){
    console.log("senior citizen");
}

//task10

let employeeName = "Bhargav";
let attendance = "Present";
let status = attendance == "Present" ? "Attendance: Present" : "Attendance: Absent";
console.log("Welcome " + employeeName);
console.log(status);