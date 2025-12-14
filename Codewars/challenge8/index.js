// If we list all the natural numbers below 10 that are multiples of 3 or 5, we get 3, 5, 6 and 9. The sum of these multiples is 23.

// Finish the solution so that it returns the sum of all the multiples of 3 or 5 below the number passed in.

// Additionally, if the number is negative, return 0.

// Note: If a number is a multiple of both 3 and 5, only count it once.

// Courtesy of projecteuler.net (Problem 1)

//SOLUTION:

function solution(number) {
  let sum = 0; // Initialize sum to 0

  // Loop through all numbers below the given number
  for (let i = 0; i < number; i++) {
    // Check if the number is a multiple of 3 or 5
    if (i % 3 === 0 || i % 5 === 0) {
      sum += i; // Add the multiple to the sum
    }
  }
  return sum; // Return the final sum
}
