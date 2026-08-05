

// Profile
const profileImage = document.getElementById("profileImage");
const imageUpload = document.getElementById("imageUpload");
const changePhoto = document.getElementById("changePhoto");

// Inputs
const adminName = document.getElementById("adminName");
const adminEmail = document.getElementById("adminEmail");

// Password
const oldPassword = document.getElementById("oldPassword");
const newPassword = document.getElementById("newPassword");
const confirmPassword = document.getElementById("confirmPassword");

// Buttons
const saveProfile = document.getElementById("saveProfile");
const savePassword = document.getElementById("savePassword");
const darkMode = document.getElementById("darkMode");
const lightMode = document.getElementById("lightMode");
const themeColor = document.getElementById("themeColor");
const emailNotification = document.getElementById("emailNotification");
const browserNotification = document.getElementById("browserNotification");
const backupData = document.getElementById("backupData");
const resetData = document.getElementById("resetData");
const logout = document.getElementById("logout");


window.onload = function () {

    // Profile
    adminName.value = localStorage.getItem("adminName") || "";
    adminEmail.value = localStorage.getItem("adminEmail") || "";

    const img = localStorage.getItem("adminProfile");

    if (img) {
        profileImage.src = img;
    }

    // Theme
    const savedColor = localStorage.getItem("themeColor");

    if (savedColor) {
        document.querySelector("header").style.background = savedColor;
        themeColor.value = savedColor;
    }

    // Notifications
    emailNotification.checked =
        localStorage.getItem("emailNotification") === "true";

    browserNotification.checked =
        localStorage.getItem("browserNotification") === "true";

    // Dark Mode
    if (localStorage.getItem("mode") === "dark") {

        document.body.style.background = "#222";
        document.body.style.color = "white";

        document.querySelectorAll(".card").forEach(card => {
            card.style.background = "#333";
            card.style.color = "white";
        });

    }

};


changePhoto.onclick = function () {

    imageUpload.click();

};

imageUpload.onchange = function () {

    const file = imageUpload.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        profileImage.src = e.target.result;

        localStorage.setItem(
            "adminProfile",
            e.target.result
        );

    };

    reader.readAsDataURL(file);

};


saveProfile.onclick = function () {

    localStorage.setItem("adminName", adminName.value);

    localStorage.setItem("adminEmail", adminEmail.value);

    alert("Profile Saved Successfully.");

};



savePassword.onclick = function () {

    if (newPassword.value === "" || confirmPassword.value === "") {

        alert("Please fill all password fields.");

        return;

    }

    if (newPassword.value !== confirmPassword.value) {

        alert("Passwords do not match.");

        return;

    }

    localStorage.setItem(
        "adminPassword",
        newPassword.value
    );

    alert("Password Changed.");

    oldPassword.value = "";
    newPassword.value = "";
    confirmPassword.value = "";

};


darkMode.onclick = function () {

    document.body.style.background = "#222";
    document.body.style.color = "white";

    document.querySelectorAll(".card").forEach(card => {

        card.style.background = "#333";
        card.style.color = "white";

    });

    localStorage.setItem("mode", "dark");

};



lightMode.onclick = function () {

    document.body.style.background = "#f1f3f4";
    document.body.style.color = "black";

    document.querySelectorAll(".card").forEach(card => {

        card.style.background = "white";
        card.style.color = "black";

    });

    localStorage.setItem("mode", "light");

};



themeColor.oninput = function () {

    document.querySelector("header").style.background =
        themeColor.value;

    localStorage.setItem(
        "themeColor",
        themeColor.value
    );

};



emailNotification.onchange = function () {

    localStorage.setItem(
        "emailNotification",
        emailNotification.checked
    );

};

browserNotification.onchange = function () {

    localStorage.setItem(
        "browserNotification",
        browserNotification.checked
    );

};



backupData.onclick = function () {

    const data = JSON.stringify(localStorage);

    console.log(data);

    alert("Backup created.\n(Check Browser Console)");

};



resetData.onclick = function () {

    if (confirm("Delete ALL saved data?")) {

        localStorage.clear();

        alert("All data deleted.");

        location.reload();

    }

};



logout.onclick = function () {

    if (confirm("Are you sure you want to logout?")) {

        window.location.href = "../Login/Loginpage.html";

    }

};