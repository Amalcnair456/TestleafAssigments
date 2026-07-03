// Example 1 - Last word length of the String
function lastWordLength(str) {
    // Split the string into an array of words
   const words = str.split(' ');
   // Return the length of the last word
    let lastWordLength = words[words.length - 1].length;
    
    // print the length of the last word
    console.log(lastWordLength);
    
}
lastWordLength('Hello World'); // Output: 5

// Example 2 - Trim the String

function trimString(str) {

    // for cleanText

    const trimmedString = str.trim(" ");

    //  find the length of the last word
    let lastword = trimmedString.split(' ');
    let lastWordLength = lastword[lastword.length - 1].length;
    console.log(`The length of the last word is ${lastWordLength}`);

}
trimString(' fly me to the moon ')

//Example 3 - Check the String is anagram or not

function anagramCheck(str1, str2){
    // Remove spaces and convert to lowercase
    const cleanStrng1 = str1.toLowerCase().split("").sort().join('');
    // second word to check
    const cleanStrng2 = str2.toLowerCase().split("").sort().join('');

    // check if the two strings are equal
   if (cleanStrng1 === cleanStrng2) {
    
  console.log(true);

   }else{
  
    console.log(false);

   }


}
anagramCheck('listen', 'silent');