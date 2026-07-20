const form = document.getElementById("contactForm");

if (form) {

form.addEventListener("submit", function(event){

event.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let subject = document.getElementById("subject").value;
let message = document.getElementById("message").value;

let result = document.getElementById("result");

if(name=="" || email=="" || subject=="" || message==""){

result.style.color="red";
result.innerHTML="Please fill in all required fields.";

}
else{

result.style.color="green";
result.innerHTML="Message sent successfully!";

form.reset();

}

});

}