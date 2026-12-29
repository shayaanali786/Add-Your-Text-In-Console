

 document.getElementById("regForm").addEventListener("submit", function (event) {
            event.preventDefault();

const data = {
username: document.getElementById("username").value,
email: document.getElementById("email").value,
password: document.getElementById("password").value,
gender: document.getElementById("gender").value,
country: document.getElementById("country").value,
message: document.getElementById("message").value
     };

console.log(data);
 });
