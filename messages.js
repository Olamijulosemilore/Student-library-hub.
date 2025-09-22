// messages.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getDatabase, ref, onChildAdded, remove } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-database.js";

// --- Firebase Config ---
const firebaseConfig = {
  apiKey: "AIzaSyDhid2pc16Vv0sTZWuSb4LbwagJmgasAZk",
  authDomain: "student-library-3fc13.firebaseapp.com",
  databaseURL: "https://student-library-3fc13-default-rtdb.europe-west1.firebasedatabase.app/",
  projectId: "student-library-3fc13",
  storageBucket: "student-library-3fc13.appspot.com",
  messagingSenderId: "69162128704",
  appId: "1:69162128704:web:af3035eb08dd4b349f16a5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Display messages
const messagesDiv = document.getElementById("messagesList");
const messagesRef = ref(database, "contactMessages");

onChildAdded(messagesRef, (snapshot) => {
  const msg = snapshot.val();
  const id = snapshot.key;

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <p><strong>Name:</strong> ${msg.name}</p>
    <p><strong>Email:</strong> ${msg.email}</p>
    <p><strong>Message:</strong> ${msg.message}</p>
    <p><strong>Sent At:</strong> ${new Date(msg.timestamp).toLocaleString()}</p>
    <button id="delete-${id}">Delete</button>
  `;

  messagesDiv.appendChild(card);

  // Delete message
  document.getElementById(`delete-${id}`).addEventListener("click", async () => {
    if (confirm("Are you sure you want to delete this message?")) {
      await remove(ref(database, `contactMessages/${id}`));
      card.remove();
    }
  });
});