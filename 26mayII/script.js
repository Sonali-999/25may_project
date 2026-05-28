let nameError=document.getElementById('nameError');
let emailError=document.getElementById('emailError');
let schoolError=document.getElementById('schoolError');
let phoneError=document.getElementById('phoneError');
let checkBoxError=document.getElementById('checkBoxError');
let radioError=document.getElementById('radioError');
let form=document.getElementById('form');

function validateName(){
let name=document.getElementById('name');

if(name.value==""){
nameError.innerHTML='Name is required';
name.style.border='1px solid red';
return false;
}

if(!name.value.match(/^[a-zA-Z ]+$/)){
nameError.innerHTML='Letters only';
name.style.border='1px solid red';
return false;
}

nameError.innerHTML='✓';
name.style.border='1px solid green';
return true;
}

function validateEmail(){
let email=document.getElementById('email');

if(email.value==""){
emailError.innerHTML='Email is required';
email.style.border='1px solid red';
return false;
}

if(!email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)){
emailError.innerHTML='Invalid email';
email.style.border='1px solid red';
return false;
}

emailError.innerHTML='✓';
email.style.border='1px solid green';
return true;
}

function validateSchool(){
let school=document.getElementById('school');

if(school.value==""){
schoolError.innerHTML='School is required';
school.style.border='1px solid red';
return false;
}

schoolError.innerHTML='✓';
school.style.border='1px solid green';
return true;
}

function validatePhone(){
let phone=document.getElementById('phone');

if(phone.value==""){
phoneError.innerHTML='Phone is required';
phone.style.border='1px solid red';
return false;
}

if(!phone.value.match(/^[0-9]{10}$/)){
phoneError.innerHTML='Enter 10 digits';
phone.style.border='1px solid red';
return false;
}

phoneError.innerHTML='✓';
phone.style.border='1px solid green';
return true;
}

function validateRadioButtons(){
let radio=document.querySelectorAll('input[type="radio"]');

for(let i of radio){
if(i.checked){
return true;
}
}

radioError.innerHTML='Required';
return false;
}

function validateCheckboxes(){
let checkBoxes=document.querySelectorAll('input[type="checkbox"]');

for(let i of checkBoxes){
if(i.checked){
return true;
}
}

checkBoxError.innerHTML='Required';
return false;
}

function validateForm(){
if(validateName()&&validateEmail()&&validateSchool()&&validatePhone()&&validateRadioButtons()&&validateCheckboxes()){
form.submit();
}
}