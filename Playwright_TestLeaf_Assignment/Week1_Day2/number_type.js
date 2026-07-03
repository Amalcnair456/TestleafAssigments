function numberType(number) {
    
    if (number > 0) {
        console.log(`${number} is a positive number`);
        return number;
    }else if(number < 0){
        console.log(`${number} is a negative number`);
        return number;
    }else{

        console.log(`${number} is zero`);
        return number;
    }
}
let num= -10;
console.log(numberType(num));
