// 2. Find the largest number in an array (using a loop)
function findLargest(array) {
    //store the max as the first variable in the array.
    let max = array[0];
    //loop through.
    for(let i = 0; i < array.length; i++){
        //use and if statment to compare if the current max is smaller if so the max will reflect the new highest.
        if(max < array[i]){
            max = array[i];
        }
    }
    return max;
}

// Test for find largest.
let testArray2 = [1, 4, 5, 4, 3]; // 5

// TODO: display the largest number in the array in the console.
console.log(findLargest(testArray2))