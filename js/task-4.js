
const formElem = document.querySelector('.login-form');
formElem.addEventListener ('submit', e => {
e.preventDefault()

const formData = new FormData(formElem);

console.log([...formData.entries()]);

const userData = Object.fromEntries(formData.entries());

const isEmpty = Object.values(userData).some(value => value.trim() === '');

if(isEmpty){
alert ('All form fields must be filled in');
return;
}


console.log(userData);
formElem.reset();
});
