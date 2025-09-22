// contact.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-database.js";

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

// Handle contact form
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const contactStatus = document.getElementById("contactStatus");

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      contactStatus.textContent = "Please fill in all fields.";
      contactStatus.style.color = "red";
      return;
    }

    try {
      await push(ref(database, "contactMessages"), {
        name,
        email,
        message,
        timestamp: Date.now()
      });

      contactStatus.textContent = "✅ Message sent successfully!";
      contactStatus.style.color = "green";
      contactForm.reset();
    } catch (err) {
      console.error(err);
      contactStatus.textContent = "❌ Failed to send message.";
      contactStatus.style.color = "red";
    }
  });
});