// Write a function that takes in a string of one or more words, and returns the same string, but with all words that have five or more letters reversed (just like the name of this kata). Strings passed in will consist of only letters and spaces. Spaces will be included only when more than one word is present.

//SOLUTION;

function spinWords(string) {
  //TODO Have fun :)
  const stringArray = string.split(" "); // split string into array of words incase of multiple words

  for (let i = 0; i < stringArray.length; i++) {
    // loop through each word
    if (stringArray[i].length >= 5) {
      // check length of each word to see if it is 5 or more
      // reverse words with 5 or more letters
      stringArray[i] = stringArray[i].split("").reverse().join("");
    }
  }
  // join the array of words back into a string and return it
  return stringArray.join(" ");
}
