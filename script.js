let notes = [];

if(localStorage.getItem("notes")){
    notes = JSON.parse(localStorage.getItem("notes"))
    showNote();
}

function addNote(){
    let note = document.getElementById("notes");
    let text = note.value;

    if(text === "") return;

    notes.push(text);

    saveNote();
    showNote();

    note.value = "";
}

function showNote(){
    let list = document.getElementById("list");

    list.innerHTML = "";

    notes.forEach((note, index) => {
        let li = document.createElement("li");

        li.innerHTML = `${note}<button onclick="deleteNote(${index})">Usuń notatkę</button>`;

        list.appendChild(li)
    });
}

function deleteNote(index){
    notes.splice(index, 1);
    saveNote();
    showNote();
}

function saveNote(){
    localStorage.setItem("notes", JSON.stringify(notes));
}