// Complete the solution so that it splits the string into pairs of two characters. If the string contains an odd number of characters then it should replace the missing second character of the final pair with an underscore ('_').

//SOLUTION

function solution(str) {
  // Create an empty array to hold the pairs
  let pairs = [];

  // Loop through the string, incrementing by 2 each time
  for (let i = 0; i < str.length; i += 2) {
    // Get the current character and the next character
    let firstChar = str[i];
    let secondChar = str[i + 1];

    // If there is no next character, replace it with an underscore
    if (!secondChar) {
      secondChar = "_";
    }

    // Combine the two characters into a pair and add it to the pairs array
    pairs.push(firstChar + secondChar);
  }

  // Return the array of pairs
  return pairs;
}
