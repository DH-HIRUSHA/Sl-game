
import { db } from "./firebase.js";

import {
  collection,
  onSnapshot,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const gamesArea = document.getElementById("games");

if (gamesArea) {
  const gamesQuery = query(
    collection(db, "games"),
    orderBy("createdAt", "desc")
  );

  onSnapshot(gamesQuery, snapshot => {
    gamesArea.replaceChildren();

    if (snapshot.empty) {
      gamesArea.textContent = "තවම Games Upload කර නැත.";
      return;
    }

    snapshot.forEach(doc => {
      const game = doc.data();

      const card = document.createElement("article");
      card.className = "game";

      const image = document.createElement("img");
      image.src = game.imageURL;
      image.alt = game.name || "Game";
      image.style.width = "100%";
      image.style.height = "160px";
      image.style.objectFit = "cover";
      image.style.borderRadius = "10px";

      const title = document.createElement("h3");
      title.textContent = game.name || "Game";

      const description = document.createElement("p");
      description.textContent = game.description || "";

      const version = document.createElement("p");
      version.textContent = "Version: " + (game.version || "1.0");

      const download = document.createElement("a");
      download.href = game.apkURL;
      download.textContent = "⬇ Download Game";
      download.download = "";
      download.target = "_blank";
      download.rel = "noopener noreferrer";
      download.className = "download-link";

      card.append(image, title, description, version, download);
      gamesArea.appendChild(card);
    });

  }, error => {
    console.error(error);
    gamesArea.textContent = "Games ලබාගැනීමේ දෝෂයක් ඇතිවුණා.";
  });
}
