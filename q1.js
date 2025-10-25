// 1. Calculate the sum of all numbers in an array (using a loop)
function sumArray(array) {
    //Create a variable to store the values.
    let sum = 0;
    //This loop goes through each index of the array then adds it to "sum".
    for(let i = 0; i < array.length; i++){
        sum+=array[i];
    }
    return sum;
}

// Test for sum array.
let testArray = [1, 2, 3, 4, 5]; // 15

// TODO: display the sum of the array in the console.
console.log(sumArray(testArray));