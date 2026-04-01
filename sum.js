const number = [10, 20, 30, 40];

function checkNumbers(number){
    let sum = 0;
    for(let i = 0; i<number.length; i=i+1){
        sum = sum + number[i];
    }
    return sum;
}
console.log("sum:", checkNumbers(number));
