/* 4. Write a program that checks if a given string is a palindrome (using a loop).
A palindrome is a word, number, or other sequence of characters that reads the same forward and backward (assume there will be no spaces, tabs or punctuation).
*/
function checkPalindrome(textInput) {
    //check indvidual characters
    let char = [];
    //store the reversed version of the textInput
    let reversedChar = "";

    //loop through the textInput
    for(let i = 0; i < textInput.length; i++){
        char+=textInput[i]
    }
    //add the reversed letters in reversedChar
    for(let i = 0; i < char.length; i++){
        reversedChar+=char[(char.length - (i+1))]
    }
    //Use ternary to return true or false depending
    return textInput === reversedChar ? true : false 
}

// Test for palindrome.
let testString = "racecar"; // true
let testString2 = "hello"; // false

// TODO: display the result of the test strings in the console.
console.log(checkPalindrome(testString));
console.log(checkPalindrome(testString2));