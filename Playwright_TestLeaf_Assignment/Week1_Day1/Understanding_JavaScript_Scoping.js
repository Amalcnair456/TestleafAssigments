//Understand global scope, function scope, and block scope by using var and let inside conditional blocks


//Global scope
let genderType = 'female';

// Function scope
function printGender() {

    // scope of var is function level
  let color = 'brown';

  // check if gender starts with female
  if (genderType === 'female') {
    var age = 30;
    let color = 'pink';
    console.log(`the color is ${color} in block level`);



  }
  console.log(`the age is ${age} in function level`);
  //Function scoped color
  console.log(`the color is ${color} in function level`);      

}
printGender();

console.log(`the gender is ${genderType}`);

genderType = 'male';

printGender();
