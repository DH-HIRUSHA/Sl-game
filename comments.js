
import { db } from "./firebase.js";

import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const commentsArea = document.getElementById("commentsList");
const form = document.getElementById("commentForm");
const message = document.getElementById("commentMessage");

if (commentsArea && form) {

  const commentsQuery = query(
    collection(db, "comments"),
    orderBy("createdAt", "desc")
  );

  onSnapshot(commentsQuery, snapshot => {
    commentsArea.replaceChildren();

    snapshot.forEach(doc => {
      const data = doc.data();

      const item = document.createElement("div");
      item.className = "game";

      const name = document.createElement("h3");
      name.textContent = data.name || "Anonymous";

      const comment = document.createElement("p");
      comment.textContent = data.message || "";

      item.append(name, comment);
      commentsArea.appendChild(item);
    });

    if (snapshot.empty) {
      commentsArea.textContent = "තවම Comments නැහැ.";
    }
  }, error => {
    console.error(error);
    commentsArea.textContent = "Comments ලබාගැනීමට නොහැකි වුණා.";
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();

    const name = document.getElementById("commentName").value.trim();
    const text = document.getElementById("commentText").value.trim();

    if (!name || !text) {
      message.textContent = "නම සහ Comment එක ඇතුළත් කරන්න.";
      return;
    }

    if (name.length > 40 || text.length > 500) {
      message.textContent = "නම අකුරු 40කටත් Comment එක අකුරු 500කටත් අඩු විය යුතුයි.";
      return;
    }

    const button = form.querySelector("button");
    button.disabled = true;
    message.textContent = "Comment එක යවමින් පවතී...";

    try {
      await addDoc(collection(db, "comments"), {
        name,
        message: text,
        createdAt: serverTimestamp()
      });

      form.reset();
      message.textContent = "✅ Comment එක සාර්ථකව එකතු කළා!";

    } catch (error) {
      console.error(error);
      message.textContent = "Comment එක යැවීමට නොහැකි වුණා.";
    } finally {
      button.disabled = false;
    }
  });
}
