function goToLogin() {
  window.location = "dashboard.html";
}
let currentType = "";
let notes = [];

function signup() {
  window.location = "dashboard.html";
}

function login() {
  window.location = "dashboard.html";
}

function uploadFile() {
  let file = document.getElementById("file").files[0];
  let subject = document.getElementById("subject").value;
  let branch = document.getElementById("branch").value;
  let year = document.getElementById("year").value;

  if (!file || !subject) {
    alert("Fill all details");
    return;
  }
let selectedType = document.getElementById("uploadType").value.trim().toLowerCase();
  let note = {
    file: URL.createObjectURL(file),
    subject,
    branch,
    year,
    type: selectedType,
    rating: 0
  };

  notes.push(note);
// ✅ Clear form after upload
document.getElementById("file").value = "";
document.getElementById("subject").value = "";
document.getElementById("branch").value = "";
document.getElementById("year").value = "";
document.getElementById("uploadType").value = "notes";
  alert("✅ Uploaded successfully!");

  document.getElementById("uploadSection").classList.add("hidden");

 displayFiltered(selectedType);
}


function rate(index, value) {
  notes[index].rating = value;
  displayNotes();
}
function openPDF(file) {
  window.open(file, "_blank");
}
function openUpload() {
  document.getElementById("uploadSection").classList.remove("hidden");
  document.getElementById("content").innerHTML = "";

  if (!currentType) currentType = "notes";

  let title = document.getElementById("uploadTitle");
  if (title) {
    title.innerText = currentType === "notes"
      ? "Upload Notes 📘"
      : "Upload PYQ Papers 📄";
  }
}

function showNotes() {
  currentType = "notes";
  document.getElementById("uploadSection").classList.add("hidden");
  displayFiltered("notes");
}

function showPYQ() {
  currentType = "pyq";
  document.getElementById("uploadSection").classList.add("hidden");
  displayFiltered("pyq");
}

function displayFiltered(type) {
  let content = document.getElementById("content");
  content.innerHTML = "";
  console.log(notes);
 let filtered = notes.filter(n => n.type.trim().toLowerCase() === type);
  if (filtered.length === 0) {
    let message = type === "notes"
      ? "Click Upload to add Notes 📘"
      : "Click Upload to add PYQ Papers 📄";

    content.innerHTML = `
      <div class="card">
        <h3>No files available 📂</h3>
        <p>${message}</p>
      </div>
    `;
    return;
  }

  filtered.forEach((n) => {
    content.innerHTML += `
      <div class="card">
        <h3>${n.subject}</h3>
        <p>${n.branch} - Year ${n.year}</p>

        <button onclick="openPDF('${n.file}')">👁 View</button>
        <a href="${n.file}" download>⬇ Download</a>

        <button onclick="editNote(${notes.indexOf(n)})">✏ Edit</button>
<button onclick="deleteNote(${notes.indexOf(n)})">🗑 Delete</button>

        <br><br>⭐ ${n.rating || 0}
      </div>
    `;
  });
}
function deleteNote(index) {
  if (confirm("Are you sure you want to delete this file?")) {
    notes.splice(index, 1);

    alert("Deleted successfully");

    // refresh current view
    if (currentType) {
      displayFiltered(currentType);
    } else {
      goHome();
    }
  }
}
function editNote(index) {
  let note = notes[index];

  // fill form with old data
  document.getElementById("subject").value = note.subject;
  document.getElementById("branch").value = note.branch;
  document.getElementById("year").value = note.year;
  document.getElementById("uploadType").value = note.type;

  // show upload form
  document.getElementById("uploadSection").classList.remove("hidden");

  // remove old note (will replace after editing)
  notes.splice(index, 1);

  alert("Edit the details and click upload again");
}


// Typing animation
let text = "Knowledge of world is waiting for you...";
let i = 0;

function typingEffect() {
  let el = document.getElementById("typing");
  if (!el) return;

  if (i < text.length) {
    el.innerHTML += text.charAt(i);
    i++;
    setTimeout(typingEffect, 40);
  }
}

window.onload = typingEffect;
function goHome() {
  document.getElementById("searchBox").value = "";
  document.getElementById("uploadSection").classList.add("hidden");
  document.getElementById("content").innerHTML = "";
  currentType = "";
  document.getElementById("searchBox").value = "";
}
function searchNotes() {
  let box = document.getElementById("searchBox");
  let search = box.value.trim().toLowerCase();

  let content = document.getElementById("content");
  content.innerHTML = "";   // ✅ CLEAR OLD DATA

  // ❗ If empty search → show message instead of all notes
  if (search === "") {
    content.innerHTML = "<p>Type something to search</p>";
    return;
  }

  let filtered = notes.filter(n =>
    n.subject.toLowerCase().includes(search) ||
    n.branch.toLowerCase().includes(search) ||
    n.year.toLowerCase().includes(search)
  );

  displaySearch(filtered);
  document.getElementById("searchBox").value = "";
}

function displaySearch(filteredNotes) {
  let content = document.getElementById("content");
  content.innerHTML = "";

  if (filteredNotes.length === 0) {
    content.innerHTML = "<p>No results found</p>";
    return;
  }

  filteredNotes.forEach((n) => {
    content.innerHTML += `
      <div class="card">
        <h3>${n.subject}</h3>
        <p>${n.branch} - Year ${n.year}</p>

        <button onclick="openPDF('${n.file}')">👁 View</button>
        <a href="${n.file}" download>⬇ Download</a>

        <br><br>⭐ ${n.rating || 0}
      </div>
    `;
  });
}
let placeholders = ["Search Maths...", "Search Physics...", "Search Chemistry...","Search Python....","Search C...","Search Data Structures..."];
let p = 0;

setInterval(() => {
  let box = document.getElementById("searchBox");
  
  if (box) {
    box.placeholder = placeholders[p];
    p = (p + 1) % placeholders.length;
  }
}, 2000);
document.getElementById("searchBox").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    searchNotes();
  }
});
document.getElementById("searchBox").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    searchNotes();
  }
});