// Inject CSS
const link = document.createElement("link");
link.href = chrome.runtime.getURL("style.css");
link.rel = "stylesheet";
document.head.appendChild(link);

function showPopup() {
  if (document.getElementById("popupContainer")) return;

  const popup = document.createElement("div");
  popup.id = "popupContainer";
  popup.className = "popup-container";

  popup.innerHTML = `
    <div class="popup-header">
      <h1>SafeBrowse Score</h1>
      <button id="closePopup">✖</button>
    </div>
    <div id="siteInfo">
      <p><strong>URL:</strong> <span id="url">Loading...</span></p>
      <p><strong>HTTPS:</strong> <span id="https">Loading...</span></p>
      <p><strong>Reputation:</strong> <span id="reputation">Loading...</span></p>
      <p><strong>Score:</strong> <span id="score">Loading...</span></p>
    </div>
  `;

  document.body.appendChild(popup);

  document.getElementById("closePopup").addEventListener("click", () => popup.remove());

  chrome.runtime.sendMessage({ action: "getSiteScore" }, (response) => {
    if (!response) return;

    document.getElementById("url").textContent = response.url;
    document.getElementById("https").textContent = response.protocol === "https:" ? "Yes" : "No";
    document.getElementById("reputation").textContent = response.reputation;

    const scoreElement = document.getElementById("score");
    scoreElement.textContent = response.score;

    // Remove old classes and apply new risk level class
    scoreElement.classList.remove("Safe","Careful","Risky","Unknown");
    scoreElement.classList.add(response.score);
  });
}

// Show popup on page load
if (document.readyState === "complete" || document.readyState === "interactive") {
  showPopup();
} else {
  window.addEventListener("DOMContentLoaded", showPopup);
}
