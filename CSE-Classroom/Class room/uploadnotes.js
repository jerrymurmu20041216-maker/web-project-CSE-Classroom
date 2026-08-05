
   SCE Classroom - Upload Notes
   ========================================================= */

function formatText(command) {
  document.execCommand(command, false, null);
  document.getElementById('noteEditor').focus();
}

document.getElementById('uploadNotesBtn').addEventListener('click', function() {
  const title = document.getElementById('noteTitle').value.trim();
  const content = document.getElementById('noteEditor').innerHTML;
  
  if (!title) {
    alert('Please enter a note title');
    return;
  }
  

  const notes = JSON.parse(localStorage.getItem('notes')) || [];
  notes.push({
    title: title,
    content: content,
    createdAt: new Date().toISOString(),
    author: JSON.parse(localStorage.getItem('currentUser')).name
  });
  localStorage.setItem('notes', JSON.stringify(notes));
  
  alert('Notes posted successfully!');
  window.location.href = 'stream.html';
});