document.getElementById('login-btn').addEventListener('click',function(event){
event.preventDefault();
const accountNumber=document.getElementById('Account-Number').value;

console.log('Account Number:',accountNumber);
const pin = document.getElementById('PIN').value;
console.log('PIN:',pin);
if(accountNumber==='123456789' && pin==='1234'){
   
  console.log('Login successful');
  window.location.href='main.html';
}
else{
  console.log('Invalid Account Number or PIN');
  alert('Invalid Account Number or PIN');
 }


})