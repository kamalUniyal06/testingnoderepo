// client.js
import WebSocket from "ws";  // use 'require' if not using ES modules

const serverUrl = "ws://44.216.167.111:8082/ws";
const deviceID = "DEV001XYZ";
const fullUrl = `${serverUrl}?device_id=${deviceID}`;

// Create WebSocket connection
const ws = new WebSocket(fullUrl);

// On connection open
ws.on("open", () => {
  console.log("✅ Connected to WebSocket");
});

// On receiving a message
ws.on("message", (data) => {
  console.log("📩 Message:", data.toString());
});

// On close to
ws.on("close", () => {
  console.log("❌ Connection closed");
});

// On error
ws.on("error", (err) => {
  console.error("⚠ Error:", err.message);
});
