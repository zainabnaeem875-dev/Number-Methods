//Javascript Number Methods
//basic methods

//toFixed() // ya method kisi number ko specified decimal places tak round off kar deta hai aur usko string ke form me return karta hai.
let price1 = 9.56789
console.log(price1.toFixed(3)) // output: 9.568
//Question
let num1 = 5.6789
console.log(num1.toFixed(2)) // output: 5.68

//toString() // ya method kisi number ko string me convert kar deta hai.
let price2 = 150
console.log(price2.toString())
console.log(typeof price2.toString()) // output: string
//Question
let num2 = 5.6789
console.log(num2.toString()) // output: "5.6789"

//toPrecision() // ya method kisi number ko specified total number of digits tak round off kar deta hai aur usko string ke form me return karta hai.
let price3 = 9.56789
console.log(price3.toPrecision(4)) // output: 9.568
//Question
let num3 = 9.876
console.log(num3.toPrecision(2)) // output: 9.9

//valueOf() // ya method kisi number ka primitive value return karta hai.
let price4 = 150
console.log(price4.valueOf()) // output: 150
//Question
let num4 = 567
console.log(num4.valueOf()) // output: 567

//toExponential() // ya method kisi number ko exponential notation me convert kar deta hai aur usko string ke form me return karta hai.
let price5 = 9.56789
console.log(price5.toExponential(2)) // output: 9.57e+0
//Question
let num5 = 12345
console.log(num5.toExponential(3)) // output: 1.235e+4

//static methods
//parseInt() // ya method kisi string ko integer me convert kar deta hai.
let str1 = "123"
console.log(Number.parseInt(str1)) // output: 123
//Question
let str2 = "45.67"
console.log(Number.parseInt(str2)) // output: 45 (decimal part is ignored)

//parseFloat() // ya method kisi string ko floating-point number me convert kar deta hai.
let str3 = "3.14"
console.log(Number.parseFloat(str3)) // output: 3.14
//Question
let str4 = "56.78"
console.log(Number.parseFloat(str4)) // output: 56.78

//isinteger() // ya method check karta hai ki given value integer hai ya nahi.
let num6 = 123
console.log(Number.isInteger(num6)) // output: true
//Question
let num7 = 123.45
console.log(Number.isInteger(num7)) // output: false

//isNaN() // ya method check karta hai ki given value NaN (Not a Number) hai ya nahi.
let value1 = "NaN"
console.log(Number.isNaN(value1)) // output: false (because "NaN" is not a number, but it's also not NaN)
//Question
let value2 = NaN
console.log(Number.isNaN(value2)) // output: true

//isFinite() // ya method check karta hai ki given value finite number hai ya nahi.
let value3 = 123
console.log(Number.isFinite(value3)) // output: true    
//Question
let value4 = Infinity // Infinity is a special value that represents an infinite quantity
console.log(Number.isFinite(value4)) // output: false (because Infinity is not a finite number)