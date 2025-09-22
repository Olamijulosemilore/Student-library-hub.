// research.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getDatabase, ref, onChildAdded } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-database.js";

// Firebase config (same as your library)
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  databaseURL: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const grid = document.querySelector(".grid");
const tabs = document.querySelectorAll(".tabs button");

let allMaterials = [];

// Fetch materials from Firebase
onChildAdded(ref(database, "researchMaterials"), snapshot => {
  const data = snapshot.val();
  allMaterials.push(data);
  displayMaterials(data.type); // initially display all "course" type
});

// Display filtered materials
function displayMaterials(type) {
  grid.innerHTML = ""; // clear grid
  allMaterials
    .filter(mat => type === "all" || mat.type === type)
    .forEach(m => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <h4>${m.title}</h4>
        ${m.description ? `<p>${m.description}</p>` : ""}
        <a href="${m.fileURL}" target="_blank"><button>Preview</button></a>
        <a href="${m.fileURL}" download><button>Cite</button></a>
      `;
      grid.appendChild(card);
    });
}

// Tab filtering
tabs.forEach(btn => {
  btn.addEventListener("click", () => {
    const typeMap = { "Course Materials": "course", "Research Papers": "research", "Study Notes": "study" };
    displayMaterials(typeMap[btn.textContent]);
  });
});