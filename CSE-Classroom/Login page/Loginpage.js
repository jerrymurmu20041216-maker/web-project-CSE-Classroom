const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");


window.onload = function(){

    let savedEmail = localStorage.getItem("userEmail");
    let savedPassword = localStorage.getItem("userPassword");


    if(savedEmail)
    {
        emailInput.value = savedEmail;
    }


    if(savedPassword)
    {
        passwordInput.value = savedPassword;
    }

};



loginBtn.addEventListener("click", function () {

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();


    if(email === "" || password === "")
    {
        alert("Please enter your email and password.");
        return;
    }


    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);


    alert("Login Successful!");


    window.location.href = "../dhashbord/deshbord.html";

});