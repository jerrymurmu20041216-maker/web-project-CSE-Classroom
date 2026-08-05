// ===============================
// ADMIN VIDEO LIBRARY
// Foradminvideo.js
// ===============================

// Load videos from localStorage
let videos = JSON.parse(localStorage.getItem("videos")) || [];

// Display videos when page loads
window.onload = function () {
    displayVideos(videos);
};

// ===============================
// SAVE VIDEOS
// ===============================
function saveVideos() {
    localStorage.setItem("videos", JSON.stringify(videos));
}

// ===============================
// GET YOUTUBE THUMBNAIL
// ===============================
function getYoutubeThumbnail(url) {

    let id = "";

    if (url.includes("watch?v=")) {
        id = url.split("watch?v=")[1].split("&")[0];
    }
    else if (url.includes("youtu.be/")) {
        id = url.split("youtu.be/")[1].split("?")[0];
    }

    if (id !== "") {
        return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
    }

    return "https://via.placeholder.com/300x180?text=Video";
}

// ===============================
// ADD VIDEO
// ===============================
function addVideo() {

    let title = document.getElementById("videoTitle").value.trim();
    let category = document.getElementById("videoCategory").value;
    let link = document.getElementById("videoLink").value.trim();
    let thumbnail = document.getElementById("thumbnailLink").value.trim();

    if (title === "" || category === "" || link === "") {
        alert("Please fill in all required fields.");
        return;
    }

    // Auto thumbnail from YouTube
    if (thumbnail === "") {
        thumbnail = getYoutubeThumbnail(link);
    }

    let video = {
        title: title,
        category: category,
        link: link,
        thumbnail: thumbnail
    };

    videos.push(video);

    saveVideos();

    displayVideos(videos);

    // Clear input fields
    document.getElementById("videoTitle").value = "";
    document.getElementById("videoCategory").value = "";
    document.getElementById("videoLink").value = "";
    document.getElementById("thumbnailLink").value = "";

    // Close popup
    document.getElementById("popup").style.display = "none";
}

// ===============================
// DISPLAY VIDEOS
// ===============================
function displayVideos(videoArray) {

    let list = document.getElementById("videolist");

    list.innerHTML = "";

    if (videoArray.length === 0) {

        list.innerHTML = `
            <h2 style="color:gray;">
                No Videos Available
            </h2>
        `;

        return;
    }

    videoArray.forEach(function(video, index){

        list.innerHTML += `

        <div class="videoCard">

            <img src="${video.thumbnail}" alt="Thumbnail">

            <div class="videoInfo">

                <h3>${video.title}</h3>

                <p><b>Category:</b> ${video.category}</p>

                <a href="${video.link}"
                   target="_blank"
                   class="watchBtn">
                   ▶ Watch Video
                </a>

                <button
                    class="deleteBtn"
                    onclick="deleteVideo(${index})">
                    Delete
                </button>

            </div>

        </div>

        `;

    });

}

// ===============================
// DELETE VIDEO
// ===============================
function deleteVideo(index) {

    let confirmDelete = confirm("Delete this video?");

    if (confirmDelete) {

        videos.splice(index,1);

        saveVideos();

        displayVideos(videos);

    }

}

// ===============================
// SEARCH
// ===============================
function searchVideo() {

    let text = document
        .getElementById("searchVideo")
        .value
        .toLowerCase();

    let result = videos.filter(function(video){

        return video.title.toLowerCase().includes(text);

    });

    displayVideos(result);

}

// ===============================
// CATEGORY FILTER
// ===============================
function showVideos(category) {

    let result = videos.filter(function(video){

        return video.category === category;

    });

    displayVideos(result);

}

// ===============================
// SHOW ALL VIDEOS
// ===============================
function showAllVideos(){

    displayVideos(videos);

}

// ===============================
// POPUP
// ===============================
const popup = document.getElementById("popup");
const plus = document.getElementById("home");

plus.onclick = function(){

    if(popup.style.display === "block"){

        popup.style.display = "none";

    }else{

        popup.style.display = "block";

    }

};

// ===============================
// CLOSE POPUP
// ===============================
window.onclick = function(event){

    if(event.target !== popup &&
       !popup.contains(event.target) &&
       event.target !== plus){

        popup.style.display = "none";

    }

};