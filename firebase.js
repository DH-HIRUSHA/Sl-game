
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

import { getStorage } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyB49tHHepIfxVGzhR0aXoDxYg9Ikhdl7c",
  authDomain: "sl-game-de4a5.firebaseapp.com",
  projectId: "sl-game-de4a5",
  storageBucket: "sl-game-de4a5.firebasestorage.app",
  messagingSenderId: "160793974317",
  appId: "1:160793974317:web:d56b76814f7789b9dacaa4"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
