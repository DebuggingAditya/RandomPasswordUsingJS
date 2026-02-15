const passwordBox = document.getElementById("password");
const length = 8;
const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbols = "!@$%&*";
const allChars = upperCase + lowerCase + number + symbols;

function createPassword() {
    let password = "";
    password = password + upperCase[Math.floor(Math.random() * upperCase.length)];
    password = password + lowerCase[Math.floor(Math.random() * lowerCase.length)];
    password = password + number[Math.floor(Math.random() * number.length)];
    password = password + symbols[Math.floor(Math.random() * symbols.length)];
    while(length > password.length){
        password = password + allChars[Math.floor(Math.random() * allChars.length)];
    }
    passwordBox.value = password;
}

/*
    Execution Order (Sequence)

    1. Math.random()
    2. upperCase.length
    3. Multiplication *
    4. Math.floor()
    5. upperCase[index]
    6. String concatenation +
    7. Assignment =


    Operator Precedence

    1. () (parentheses)
    2. . (property access)
    3. *
    4. Function calls
    5. [] (indexing)
    6. +
    7. =
*/