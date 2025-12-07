window.onload = function() {
  const iframe = document.getElementById("outputFrame");
  iframe.srcdoc = "<h2 style='font-family:sans-serif; text-align:center; color:#007aff;'>Welcome ✨</h2>";
};

function sendToN8N() {
  const input = document.getElementById("userInput").value;
  const iframe = document.getElementById("outputFrame");

  if (!input.trim()) {
    iframe.srcdoc = "<h2 style='font-family:sans-serif; text-align:center; color:#ff3b30;'>Please enter something!</h2>";
    return;
  }

  fetch("https://your-n8n-instance.onrender.com/webhook/vibe-agent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: input })
  })
  .then(res => res.json())
  .then(data => {
    if (data.code) {
      iframe.srcdoc = data.code;
    } else {
      iframe.srcdoc = "<pre>" + JSON.stringify(data, null, 2) + "</pre>";
    }
  })
  .catch(err => {
    iframe.srcdoc = "<h2 style='color:red;'>Error connecting to n8n</h2><pre>" + err + "</pre>";
  });
}