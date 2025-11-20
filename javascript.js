let firstname = "John";
let lastname = "Doe";

console.log(firstname);
console.log(lastname);

let age = 11;
console.log(age);

age = 54;
console.log(age);

const pi = 3.14;

console.log(pi);

console.log(23+97);

console.log((4 + 6 + 9) / 77);

function add7(number){
    return number + 7;
}

const number = 10;
console.log(add7(number));

function multiply(num1,num2){
    return num1 * num2;
}

console.log(multiply(3,2));

function capitalize(String){
    return String.toLowerCase().split(' ').map(function(word) {
        return word.replace(word[0], word[0].toUpperCase());
    }).join('');
};

console.log(capitalize("aBcd"));

function lastLetter(String){
    return String.slice(-1)
}

console.log(lastLetter('abcd'));