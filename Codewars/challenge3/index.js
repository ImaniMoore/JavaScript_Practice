// Welcome.

// In this kata you are required to, given a string, replace every letter with its position in the alphabet.

// If anything in the text isn't a letter, ignore it and don't return it.

//SOLUTION:

function alphabetPosition(text) {
  // create an empty array to hold the positions of the letters
  let positions = [];

  // convert the text to lowercase to make it easier to compare
  text = text.toLowerCase();

  // loop through each character in the text
  for (let i = 0; i < text.length; i++) {
    // get the character code of the current character
    let charCode = text.charCodeAt(i);

    // check if the character is a letter (a-z)
    if (charCode >= 97 && charCode <= 122) {
      // calculate the position of the letter in the alphabet (1-26) by subtracting 96 from the char code because 'a' is 97 in ASCII
      let position = charCode - 96;

      // add the position to the positions array
      positions.push(position);
    }
  }

  // join the positions array into a string with spaces and return it
  return positions.join(" ");
}
