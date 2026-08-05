/=========================
   SCE Classroom - Upload Video
   ========================================================= */

const videoInput = document.getElementById('videoInput');
const videoPreview = document.getElementById('videoPreview');
const videoPlayer = document.getElementById('videoPlayer');
const uploadArea = document.getElementById('uploadArea');

videoInput.addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file) {
    const url = URL.createObjectURL(file);
    videoPlayer.src = url;
    videoPreview.style.display = 'block';
    uploadArea.style.display = 'none';
  }
});

document.getElementById('uploadVideoBtn').addEventListener('click', function() {
  const title = document.getElementById('videoTitle').value.trim();
  if (!title) {
    alert('Please enter a video title');
    return;
  }
  o 
  alert('Video uploaded successfully!');
  window.location.href = 'stream.html';
});