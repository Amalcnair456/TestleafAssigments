function gradeCalculations(scores) {
    switch (true) {
        case scores>=90:
            return "A";
            break;
        case scores>=75:    
            return "B";
            break;
        case scores>=60:
            return "C";
            break;    
        default:
            return "D";
            break;
    }
    
}

let studentScore = 85;
console.log(`The student grade is ${gradeCalculations(studentScore)}`);

