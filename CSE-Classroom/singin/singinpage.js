// Get Form
const signupForm = document.getElementById("signupForm");

// Submit Event
signupForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get values
    const username = document.getElementById("username").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const role = document.getElementById("role").value;

    const password = document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;



    // Empty check
    if (
        username === "" ||
        email === "" ||
        role === "" ||
        password === "" ||
        confirmPassword === ""
    ) {

        alert("Please fill in all required fields.");

        return;
    }



    // Email Validation
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;

    }



    // Password Length
    if (password.length < 6) {

        alert("Password must be at least 6 characters.");

        return;

    }



    // Password Match
    if (password !== confirmPassword) {

        alert("Passwords do not match.");

        return;

    }



    // Check if email already exists
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const emailExists = users.some(user => user.email === email);

    if (emailExists) {

        alert("This email is already registered.");

        return;

    }



    // Create user object
    const newUser = {

        username: username,

        email: email,

        phone: phone,

        role: role,

        password: password

    };



    // Save
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));



    alert("Account Created Successfully!");



    // Go to Login Page
    window.location.href =
        "../Login page/Loginpage.html";

});