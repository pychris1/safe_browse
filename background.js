// background.js
function mapScoreToRisk(score) {
  if (score >= 80) return "Safe";
  if (score >= 50) return "Careful";
  if (score > 0) return "Risky";
  return "Unknown";
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "getSiteScore") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const url = new URL(tabs[0].url);

      fetch(`http://localhost:3000/check-reputation?url=${url.hostname}`)
        .then((response) => response.json())
        .then((data) => {
          const riskText = mapScoreToRisk(data.score); // convert number to text
          sendResponse({
            url: url.hostname,
            protocol: url.protocol,
            reputation: data.reputation,
            score: riskText // send Safe / Careful / Risky / Unknown
          });
        })
        .catch(() => {
          sendResponse({
            url: url.hostname,
            protocol: url.protocol,
            reputation: "error fetching reputation",
            score: "Unknown"
          });
        });
    });

    return true; // Keep async
  }
});
