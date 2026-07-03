

function isPalindrome(str) {
     //Convert the input into characters
     const characters = str.split('');

     // Empty variable to store the reversed characters
     let reversedCharacters = '';

     // Loop through the character in reverse order and store them in the reversedCharacters variable
     for (let i = characters.length - 1; i>=0; i--)
     {
        // add the character to the reversedCharacters variable
        reversedCharacters += characters[i];

     }
     console.log(`The reversed string is ${reversedCharacters}`);

     // send the reversed string back
        return reversedCharacters;
    
}
function checkPalindrome(str) {
    // call the isPalindrome function to get the reversed string
    const reversedString = isPalindrome(str);

    if (str === reversedString) {
        console.log(`${str} is a palindrome`);
    }   else{
        console.log(`${str} is not a palindrome`);
    }
}
checkPalindrome('raceca');