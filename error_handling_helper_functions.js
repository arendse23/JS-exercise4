// TODO: Create a function that validates user input
function validateInput(input){
    if (typeof input !== 'string') {
        throw new Error('Input must be a string');
    }
}
  

// TODO: Create a function that demonstrates multiple error types 
function demonstrateErrors(input) {
    validateInput(input);
    if (input.Error) {
        throw new Error('Input cannot contain the word "Error"');
    }
    if (input.length > 10) {
        throw new Error('Input cannot be longer than 10 characters');
    }
    if (input.includes('!') || input.includes('@') || input.includes('#')) {
        throw new Error('Input cannot contain special characters');
    }
}
try {
    demonstrateErrors('Password#');
} catch (error) {
    console.error(error.message);
}
 

// TODO: Create a collection of helper functions for string manipulation 
function toUpperCase(str) {
    validateInput(str);
    return str.toUpperCase();
}
function toLowerCase(str) {
    validateInput(str);
    return str.toLowerCase();
}
function trim(str) {
    validateInput(str);
    return str.trim();
}
console.log(toUpperCase('goodbye'));
console.log(toLowerCase('WORLD'));
console.log(trim('   JavaScript   '));

// TODO: Create helper functions for array operations 
function arraySum(arr) {
    if (!Array.isArray(arr)){
        throw new Error('Input must be an array');
    }
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] !== 'number') {
            throw new Error('Array elements must be numbers');
        }
        sum += arr[i];
    }
    return sum;
}
console.log(arraySum([1, 2, 3, 4, 5, 6]))



