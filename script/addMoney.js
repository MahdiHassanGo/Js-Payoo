// document.getElementById('btn-add-money').addEventListener('click',function(event){


// event.preventDefault();
// const amount = document.getElementById('add-money-amount').value;
// console.log('Amount to add:', amount);
// const convertedAmount = parseFloat(amount);
// const pin = document.getElementById('add-money-pin').value;
// console.log('PIN entered:', pin);
// const convertedPin = parseInt(pin, 10); 

//     const mainBalanceElement = document.getElementById('main-balance').innerText;
//     const convertedMainBalance = parseFloat(mainBalanceElement);

    
// if(convertedPin ===1234){
//     console.log('PIN is correct. Proceeding to add money.');
//    const sum = convertedMainBalance+convertedAmount;
//    console.log('New balance after addition:', sum);
//    document.getElementById('main-balance').innerText = sum
//    alert('Money added successfully! New Balance: $' + sum.toFixed(2));


// }
// else{
// console.log('Incorrect PIN. Cannot add money.');
// alert('Incorrect PIN. Please try again.');
// return;
// }


// });



document.getElementById('btn-add-money').addEventListener('click', function(event) {
    event.preventDefault();

    const amount = getInputValueById('add-money-amount');   
    console.log('Amount to add:', amount);


    const pin = getInputValueById('add-money-pin');   
    console.log('PIN entered:', pin);   



    const account = document.getElementById('main-balance').value;
    const convertedMainBalance = parseFloat(account);
    const convertedAmount = parseFloat(amount);
    


if(account.length ===5){
    if(pin ===1234){
    console.log('PIN is correct. Proceeding to add money.');
   const sum = convertedMainBalance+convertedAmount;
   console.log('New balance after addition:', sum);
   document.getElementById('main-balance').innerText = sum
   alert('Money added successfully! New Balance: $' + sum.toFixed(2));
    }

}
else{
console.log('Incorrect PIN. Cannot add money.');
alert('Incorrect PIN. Please try again.');
return;
}




});  