existingClasses

const joinClassForm = document.getElementById("joinClassForm");

joinClassForm.addEventListener("submit", function(e){
    e.preventDefault();
    
    let code = document.getElementById("classCode").value.trim().toLowerCase();
    document.getElementById("codeError").textContent = "";
    
    if(!code){
        document.getElementById("codeError").textContent = "Please enter a class code.";
        return;
    }
    
    let existingClasses = JSON.parse(localStorage.getItem('classes')) || [];
    let match = existingClasses.find(c => c.code.toLowerCase() === code);
    
    if(!match){
        document.getElementById("codeError").textContent = "Invalid class code. Please check and try again.";
        return;
    }
    
    let user = JSON.parse(localStorage.getItem("currentUser")) || {name: "Student"};
    
    if(!match.students.includes(user.name)){
        match.students.push(user.name);
        localStorage.setItem('classes', JSON.stringify(existingClasses));
    }
    
    document.getElementById("joinText").style.display = "none";
    document.getElementById("loader").style.display = "block";
    
    setTimeout(function(){
        window.location.href = "dashboard.html";
    }, 1000);
});