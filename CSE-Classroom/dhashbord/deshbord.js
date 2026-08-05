

const upload = document.getElementById("upload");
const profile = document.getElementById("profile");


profile.addEventListener("click", function () {
    upload.click();
});


upload.addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
       
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert('Image must be less than 5MB');
            return;
        }

        const imageUrl = URL.createObjectURL(file);
        profile.src = imageUrl;

        profile.onload = function() {
            URL.revokeObjectURL(imageUrl);
        };
    }
});


const calBtn = document.getElementById("cal-btn");
const calendarBox = document.getElementById("calendar-box");
const realCalendar = document.getElementById("real-calendar");


realCalendar.valueAsDate = new Date();

calBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    calendarBox.classList.toggle("visible");
});


document.addEventListener("click", (e) => {
    if (!calendarBox.contains(e.target) && e.target !== calBtn && !calBtn.contains(e.target)) {
        calendarBox.classList.remove("visible");
    }
});


const homeBtn = document.getElementById("home-btn");
const settBtn = document.getElementById("sett-btn");

homeBtn.addEventListener("click", () => {
    window.location.href = "deshbord.html";
});

settBtn.addEventListener("click", () => {
    alert("Settings panel coming soon!");
});


document.addEventListener("keydown", (e) => {
   
    if (e.key === "Escape") {
        calendarBox.classList.remove("visible");
    }
});