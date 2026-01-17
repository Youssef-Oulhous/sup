const btn = document.getElementById("sub-btn");
const messageElement = document.getElementById("message");

const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const msg = document.getElementById("msg");

btn.addEventListener('click', ()=> {
    
    if (!name.value || !email.value || !phone.value ) {
        messageElement.textContent = "some of the fields is empty !";
        messageElement.style.color = 'red';
    } else {
        console.log('testing');
        messageElement.textContent = "Submission success";
        messageElement.style.color = 'green';
        
        
        name.value = '';
        email.value = '';
        phone.value = '';
        msg.value = '';
    }
    
    messageElement.style.display = 'flex';
    messageElement.style.justifyContent = 'center';
    messageElement.style.textAlign = 'center';
    messageElement.style.fontSize = '16px';
});
