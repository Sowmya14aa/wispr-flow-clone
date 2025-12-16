const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const copyBtn = document.getElementById("copyBtn");
const statusDiv = document.getElementById("status");
const transcriptArea = document.getElementById("transcript");

let mediaRecorder;
let socket;

startBtn.addEventListener("click", async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const apiKey = "ced8e7ca4ade55ffc4972eb26b0d8fa078728f52";

    if (apiKey === "DEEPGRAM_API_KEY_HERE") {
      alert(" Deepgram API Key in src/main.js line 15!");
      return;
    }

    statusDiv.textContent = "Connecting to Deepgram...";

    socket = new WebSocket(
      "wss://api.deepgram.com/v1/listen?model=nova-2&smart_format=true",
      ["token", apiKey]
    );

    socket.onopen = () => {
      statusDiv.textContent = "🟢 Listening...";
      mediaRecorder = new MediaRecorder(stream, { mimeType: "audio/webm" });

      mediaRecorder.addEventListener("dataavailable", (event) => {
        if (event.data.size > 0 && socket.readyState === 1) {
          socket.send(event.data);
        }
      });

      mediaRecorder.start(250);

      startBtn.disabled = true;
      stopBtn.disabled = false;
      copyBtn.disabled = true; // Disable copy while recording starts
    };

    socket.onmessage = (message) => {
      const received = JSON.parse(message.data);
      const transcript = received.channel?.alternatives[0]?.transcript;

      if (transcript && received.is_final) {
        transcriptArea.value += transcript + " ";
        transcriptArea.scrollTop = transcriptArea.scrollHeight;
        copyBtn.disabled = false; // 2. Enable Copy Button when text appears
      }
    };

    socket.onerror = (error) => {
      console.error(error);
      statusDiv.textContent = "🔴 Connection Error";
    };

    socket.onclose = () => {
      statusDiv.textContent = "Connection Closed";
    };
  } catch (err) {
    console.error(err);
    alert("Microphone access denied. Check settings.");
  }
});

stopBtn.addEventListener("click", () => {
  if (mediaRecorder) {
    mediaRecorder.stop();
    mediaRecorder.stream.getTracks().forEach((track) => track.stop());
  }
  if (socket) {
    socket.close();
  }
  startBtn.disabled = false;
  stopBtn.disabled = true;
  statusDiv.textContent = "Ready";
});

// 3. New Copy Functionality
copyBtn.addEventListener("click", () => {
  if (transcriptArea.value.trim() === "") return;

  // Select the text
  transcriptArea.select();
  transcriptArea.setSelectionRange(0, 99999); // For mobile compatibility

  // Copy to clipboard
  navigator.clipboard
    .writeText(transcriptArea.value)
    .then(() => {
      // Visual feedback
      const originalText = statusDiv.textContent;
      statusDiv.textContent = "✅ Text Copied!";

      // Reset status after 2 seconds
      setTimeout(() => {
        statusDiv.textContent = originalText;
      }, 2000);
    })
    .catch((err) => {
      console.error("Failed to copy: ", err);
      statusDiv.textContent = "❌ Failed to copy";
    });
});
