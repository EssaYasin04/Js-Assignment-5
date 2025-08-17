// 1a- Comparision Operator

console.log("1a- Comparision Operator")

var num1 = 10;
var num2 = "10";
if (num1 == num2) {
    console.log("True")
}


// 1b- Comparision Operator

console.log("1b- Comparision Operator")

var age = Number(prompt("Enter your age."))
if (age >= 18) {
    console.log("Eligible")
}
else {
    console.log("Not Eligible")
}


// 2a - If Else & Nested Conditions 

console.log("2a - If Else & Nested Conditions")

var testmarks = Number(prompt("How many marks did you get?"))

if (testmarks >= 80) {
    console.log("Grade: " + "A")
}
else if (testmarks >= 60 && testmarks < 80) {
    console.log("Grade: " + "B")
}
else if (testmarks >= 40 && testmarks < 60) {
    console.log("Grade: " + "C")
}
else if (testmarks < 40) {
    console.log("Grade: " + "Fail")
}


// 2b - If Else & Nested Conditions 

console.log("2b - If Else & Nested Conditions")

var score = Number(prompt("Enter your score"))

if (score > 90) {
    console.log("Your score is excellent")
}
else if (score >= 70 && score <= 90) {
    console.log("Your score is good")
}
else if (score <= 70) {
    console.log("Your score needs improvement")
}

// 3 - Arrays

console.log("3 - Arrays")

var fruits = ["Apple", "Banana", "Cherry", "Pineapple", "Orange"]
console.log(fruits)

console.log("First Fruit in the array: " + fruits[0])
console.log("Last Fruit in the array: " + fruits[4])

// 4a - Adding,  Removing, Inserting, Extracting Elements

console.log("4a - Adding,  Removing, Inserting, Extracting Elements")

var numbers = [1, 2, 3, 4, 5, 6, 7]
console.log(numbers)
numbers.push(8)
console.log(numbers)

// 4b - Adding,  Removing, Inserting, Extracting Elements

console.log("4b - Adding,  Removing, Inserting, Extracting Elements")

var letters = ["a", "b", "c", "d", "e", "f"]
console.log(letters)
letters.pop()
console.log(letters)

// 4 c & d - Adding,  Removing, Inserting, Extracting Elements

console.log("4 c & d - Adding,  Removing, Inserting, Extracting Elements")

var names = ["abdul", "bilal", "zain", "khan"]
console.log(names)

names.unshift("saim")
console.log(names)

names.shift()
console.log(names)

// 4e - Adding,  Removing, Inserting, Extracting Elements

console.log("4e- Adding,  Removing, Inserting, Extracting Elements")

var numbers = [10, 20, 30, 40, 50, 60]
console.log(numbers)
var mid = Math.floor(numbers.length / 2)

numbers.splice(mid, 0, 90)
console.log(numbers)

// 4f - Adding,  Removing, Inserting, Extracting Elements

console.log("4f- Adding,  Removing, Inserting, Extracting Elements")

var furniture = ["sofa", "bedside table", "bed", "lamp"]
console.log(furniture)

forsale = furniture[1]
furniture.splice(1, 1)
console.log(furniture)

var sale = [forsale]
console.log(sale)

// 5a - Loops

console.log("5a - Loops")

for (var i = 5; i <= 5; i++) {
    for (j = 12; j >= 0; j--)
        console.log(i + " X " + j + " = " + i * j)
}

// 5b - Loops

console.log("5b - Loops")

var numarr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
var target = Number(prompt("what number do you want to find?"))
found = false

for (var i = 0; i < numarr.length; i++) {
    if (numarr[i] === target)
        found = true
    console.log("Found")
    break
}
