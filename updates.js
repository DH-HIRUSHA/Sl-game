
import { db } from "./firebase.js";

import {
  collection,
  query,
  orderBy,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const updatesArea = document.getElementById("updatesList");

if (updatesArea) {
  const updatesQuery = query(
    collection(db, "updates"),
    orderBy("createdAt", "desc")
  );

  onSnapshot(updatesQuery, snapshot => {
    updatesArea.replaceChildren();

    if (snapshot.empty) {
      updatesArea.textContent = "තවම Updates නැහැ.";
      return;
    }

    snapshot.forEach(doc => {
      const data = doc.data();

      const item = document.createElement("article");
      item.className = "game";

      const title = document.createElement("h3");
      title.textContent = data.title || "SL GAMES Update";

      const description = document.createElement("p");
      description.textContent = data.description || "";

      item.append(title, description);
      updatesArea.appendChild(item);
    });
  }, error => {
    console.error(error);
    updatesArea.textContent = "Updates ලබාගැනීමට නොහැකි වුණා.";
  });
}
