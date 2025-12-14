// Complete the method/function so that it converts dash/underscore delimited words into camel casing. The first word within the output should be capitalized only if the original word was capitalized (known as Upper Camel Case, also often referred to as Pascal case). The next words should be always capitalized.

// Examples
// "the-stealth-warrior" gets converted to "theStealthWarrior"

// "The_Stealth_Warrior" gets converted to "TheStealthWarrior"

// "The_Stealth-Warrior" gets converted to "TheStealthWarrior"

// SOLUTION
function toCamelCase(str) {
  // Split the string into an array of words using regex to match both dashes and underscores
  let words = str.split(/[-_]/);

  // Loop through the words starting from the second word
  for (let i = 1; i < words.length; i++) {
    // start from index 1 to skip the first word
    // Capitalize the first letter of each word and concatenate it with the rest of the word
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1); // capitalize first letter and add the rest of the word
  }

  // Join the words back into a single string and return it
  return words.join("");
}
