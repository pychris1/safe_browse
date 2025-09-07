document.addEventListener("DOMContentLoaded", () => {
  chrome.runtime.sendMessage({ action: "getSiteScore" }, (response) => {
    if (!response) {
      document.getElementById("siteInfo").innerHTML = "Error fetching site info.";
      return;
    }

    document.getElementById("url").textContent = response.url;
    document.getElementById("https").textContent = response.protocol === "https:" ? "Yes" : "No";
    document.getElementById("reputation").textContent = response.reputation;

    const scoreElement = document.getElementById("score");
    scoreElement.textContent = response.score;

    // Remove old classes and apply new risk level class
    scoreElement.classList.remove("Safe","Careful","Risky","Unknown");
    scoreElement.classList.add(response.score);
  });

  document.getElementById("closePopup").addEventListener("click", () => window.close());
});
