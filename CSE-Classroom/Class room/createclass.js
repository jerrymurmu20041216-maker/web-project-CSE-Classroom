 



const createClassForm = document.getElementById("createClassForm");

const BANNER_COLORS = [
  ['#188038', '#2e9e4f'],
  ['#1a73e8', '#4d94ff'],
  ['#e37400', '#f4a13b'],
  ['#9334e6', '#c58af9'],
  ['#d93025', '#f28b82'],
  ['#039be5', '#4fc3f7'],
];

function randomCode() {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s.slice(0, 3) + s.slice(3);
}

createClassForm.addEventListener("submit", function(e){
    e.preventDefault();
    
    let name = document.getElementById("className").value.trim();
    let section = document.getElementById("section").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let room = document.getElementById("room").value.trim();
    
    if(!name){
        document.getElementById("nameError").textContent = "Class name is required.";
        return;
    }
    
    let user = JSON.parse(localStorage.getItem("currentUser"));
if (!user || !user.name) {
    user = {name: "Teacher"};
}
    let existingClasses = JSON.parse(localStorage.getItem('classes')) || [];
    
    let newClass = {
        id: 'c' + Date.now(),
        name: name,
        section: section,
        subject: subject,
        room: room,
        teacher: user.Teacher,
        code: randomCode(),
        color: BANNER_COLORS[existingClasses.length % BANNER_COLORS.length],
        students: [],
        stream: [],
        classwork: [],
    };
    
    existingClasses.push(newClass);
    localStorage.setItem('classes', JSON.stringify(existingClasses));
    
    document.getElementById("createText").style.display = "none";
    document.getElementById("loader").style.display = "block";
    
    setTimeout(function(){
        window.location.href = "dashboard.html";
    }, 1000);
});