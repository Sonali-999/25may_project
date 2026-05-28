//1. deposit some money
//2. dettrmine number of lines to bet on
//3. collect a bet amount
//4. spin the slot
//5. check if use wins
//6. give the user the winning
//7. play again

// function deposit(){
//     return 1
// }
const prompt = require("prompt-sync")();
const deposit=()=>{
    whilr(true){
        const depositAMount = prompt("Enter a deposit amount: ")
        const numberDepositAmount = parseFloat(depositAmount);
        if(isNaN(numberDepositAmount)||(numberDepositAmount<=0)){
            console.log("Invalid deposit amount, try again.");

        }else{
            return numberDepositAmount;
        }
    }
};
const getNUmberOfLines 

