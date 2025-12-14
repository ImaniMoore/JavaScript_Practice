// You are given an array (which will have a length of at least 3, but could be very large) containing integers. The array is either entirely comprised of odd integers or entirely comprised of even integers except for a single integer N. Write a method that takes the array as an argument and returns this "outlier" N.

//SOLUTION

function findOutlier(integers) {
  let evenCount = 0;

  // Check first three numbers to find majority
  for (let i = 0; i < 3; i++) {
    if (integers[i] % 2 === 0) evenCount++; // count even numbers
  }

  const majorityEven = evenCount >= 2; // if 2 or more are even, majority is even or else odd

  // Now find the outlier
  for (let i = 0; i < integers.length; i++) {
    // loop through the array
    if (majorityEven && integers[i] % 2 !== 0) return integers[i]; // if majority are even, outlier is odd
    if (!majorityEven && integers[i] % 2 === 0) return integers[i]; // if majority are odd, outlier is even
  }
}
