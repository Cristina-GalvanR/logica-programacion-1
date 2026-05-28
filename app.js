
// 1. Request the 3 numbers from the user and convert them to numbers
let num1 = Number(prompt("Enter the first number:"));
let num2 = Number(prompt("Enter the second number:"));
let num3 = Number(prompt("Enter the third numbe"));

//Validate that they are numbers

if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
    console.error("Por favor, introduce solo números válidos.");
} else {

//Equalize the numbers
    if (num1 === num2 && num2 === num3) {
        console.log(`Los números son iguales: ${num1}, ${num2} y ${num3}`);
    } else {
        let largest , middle, minor;

//Order the numbers from greatest to least and from least to greatest
        if (num1 >= num2 && num1 >= num3) {
            largest  = num1;
            if (num2 >= num3) {
                middle = num2;
                minor = num3;
            } else {
                middle = num3;
                minor = num2;
            }
        } 
        
        else if (num2 >= num1 && num2 >= num3) {
            largest  = num2;
            if (num1 >= num3) {
                middle = num1;
                minor = num3;
            } else {
                middle = num3;
                minor = num1;
            }
        }

//Print the results to the console
        console.log(`The largest number is : ${largest }`);
        console.log(`The middle number is: ${middle}`);
        console.log(`The smallest number is: ${minor}`);
        
        console.log(`Numbers ordered from greatest to least: ${largest }, ${middle}, ${minor}`);
        console.log(`Numbers ordered from least to greatest : ${minor}, ${middle}, ${largest }`);
    }
}
