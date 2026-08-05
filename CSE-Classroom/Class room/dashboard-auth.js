
  

let user = JSON.parse(localStorage.getItem("currentUser"));

if(!user || user.login !== true){
    window.location.href = "login.html";
}

//
function getInitials(name) {
    if (!name) return "U";
    return name.split(' ').filter(w => w.length > 0).slice(0, 2).map(w => w[0].toUpperCase()).join('');
}

let avatar = document.getElementById("userAvatar");
if(avatar && user.name){
    avatar.innerHTML = getInitials(user.name);
    avatar.title = user.name;
}


function logout(){
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}