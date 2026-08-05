const adminEmail = "jerrymurmu20041216@gmail.com";
const adminPassword = "16122004sdb";

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", function () {

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (email === "" || password === "") {
        alert("Please enter your email and password.");
        return;
    }

    if (email === adminEmail && password === adminPassword) {
        alert("Welcome Admin!");
        window.location.href = "../ForadminDashbord/ForadminDashbord.html";
    } else {
        alert("Incorrect Email or Password.");
    }
});