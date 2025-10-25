// 3. Remove duplicates from an array (using a loop). FYI: array.includes(element) checks if an element is in an array
function removeDuplicates(array) {
    //Define two storages, use set to clear duplicates then store back into unique array.
    const unique = new Set();
    const uniqueArray = [];
    //My first loop adds it to the Set() to get rid of duplicates.
    for(let i = 0; i < array.length; i++){
        unique.add(array[i])
    }
    //The second loop then pushes those values to the uniqueArray so when we return it displays as an array.
    for(const value of unique){
        uniqueArray.push(value);
    }
    return uniqueArray;
}

// Test for remove duplicates

let testArray3 = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5]; // [1, 2, 3, 4, 5]

// TODO: display the array with duplicates removed in the console
console.log(removeDuplicates(testArray3));