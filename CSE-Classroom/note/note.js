const addBtn=document.getElementById("addBtn");
const container=document.getElementById("notesContainer");

let notes=JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes(){

    localStorage.setItem("notes",JSON.stringify(notes));

}

function showNotes(){

    container.innerHTML="";

    notes.forEach((note,index)=>{

        let card=document.createElement("div");

        card.className="note";

        card.innerHTML=`

        <h3>Note ${index+1}</h3>

        <textarea onchange="updateNote(${index},this.value)">${note.text}</textarea>

        <div class="date">

        Created : ${note.date}

        </div>

        <button class="delete" onclick="deleteNote(${index})">

        Delete

        </button>

        `;

        container.appendChild(card);

    });

}

addBtn.addEventListener("click",()=>{

    let now=new Date();

    let date=now.toLocaleString();

    notes.unshift({

        text:"",

        date:date

    });

    saveNotes();

    showNotes();

});

function deleteNote(index){

    if(confirm("Delete this note?")){

        notes.splice(index,1);

        saveNotes();

        showNotes();

    }

}

function updateNote(index,value){

    notes[index].text=value;

    saveNotes();

}

showNotes();