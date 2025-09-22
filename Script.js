// script.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getDatabase, ref, push, onChildAdded, remove } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-database.js";

// --- Firebase Config ---
const firebaseConfig = {
  apiKey: "AIzaSyDhid2pc16Vv0sTZWuSb4LbwagJmgasAZk",
  authDomain: "student-library-3fc13.firebaseapp.com",
  databaseURL: "https://student-library-3fc13-default-rtdb.europe-west1.firebasedatabase.app/",
  projectId: "student-library-3fc13",
  storageBucket: "student-library-3fc13.appspot.com",
  messagingSenderId: "69162128704",
  appId: "1:69162128704:web:af3035eb08dd4b349f16a5",
  measurementId: "G-RTEJLL7L1H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// --- Upload Logic ---
const uploadForm = document.getElementById("uploadForm");
if (uploadForm) {
  uploadForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const courseCode = document.getElementById("courseCode").value.trim();
    const department = document.getElementById("department").value.trim();
    const title = document.getElementById("title").value.trim();
    const fileURL = document.getElementById("fileLink").value.trim();
    const description = document.getElementById("description").value.trim();
    const tags = document.getElementById("tags").value.trim();
    
    if (!fileURL) return alert("Please provide a file link!");
    
    try {
      await push(ref(database, "materials"), {
        courseCode,
        department,
        title,
        fileURL,
        description,
        tags
      });
      
      alert("✅ Material added successfully!");
      uploadForm.reset();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to add material: " + err.message);
    }
  });
}

// --- Library Logic ---
const libraryDiv = document.getElementById("library");
if (libraryDiv) {
  const materialsRef = ref(database, "materials");
  
  onChildAdded(materialsRef, (snapshot) => {
    const m = snapshot.val();
    const id = snapshot.key; // unique id for this material
    
    const card = document.createElement("div");
    card.classList.add("card");
    
    card.innerHTML = `
      <h3>${m.courseCode} - ${m.title}</h3>
      <p>Department: ${m.department}</p>
      ${m.description ? `<p>${m.description}</p>` : ""}
      <a href="${m.fileURL}" target="_blank"><button>Preview</button></a>
      <a href="${m.fileURL}" download><button>Download</button></a>
      ${m.tags ? `<p>Tags: ${m.tags}</p>` : ""}
      <button id="delete-${id}" style="background-color:red; color:white; margin-top:5px;">Delete</button>
    `;
    
    libraryDiv.appendChild(card);
    
    // --- Delete button logic ---
    document.getElementById(`delete-${id}`).addEventListener("click", async () => {
      if (confirm("Are you sure you want to delete this material?")) {
        await remove(ref(database, `materials/${id}`));
        card.remove();
      }
    });
  });
}
