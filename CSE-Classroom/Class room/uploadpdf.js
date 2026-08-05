/
   SCE Classroom - Upload PDF
   ========================================================= */

const pdfInput = document.getElementById('pdfInput');
const fileList = document.getElementById('fileList');
let selectedFiles = [];

pdfInput.addEventListener('change', function(e) {
  selectedFiles = Array.from(e.target.files);
  renderFileList();
});

function renderFileList() {
  fileList.innerHTML = selectedFiles.map((file, i) => `
    <div class="file-item">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d93025" stroke-width="2">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
      <div class="file-info">
        <div class="file-name">${file.name}</div>
        <div class="file-size">${(file.size / 1024).toFixed(1)} KB</div>
      </div>
      <button class="remove-btn" onclick="removeFile(${i})">&times;</button>
    </div>
  `).join('');
}

function removeFile(index) {
  selectedFiles.splice(index, 1);
  renderFileList();
}

document.getElementById('uploadPdfBtn').addEventListener('click', function() {
  const title = document.getElementById('pdfTitle').value.trim();
  if (!title) {
    alert('Please enter a document title');
    return;
  }
  if (selectedFiles.length === 0) {
    alert('Please select a PDF file');
    return;
  }
  alert('PDF uploaded successfully!');
  window.location.href = 'stream.html';
});