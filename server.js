// CatCam server
// Serves the camera + viewer pages and runs a self-hosted PeerJS
// signaling server at /peerjs. Video never touches this server —
// it streams phone-to-phone via WebRTC.

const express = require("express");
const http = require("http");
const path = require("path");
const { ExpressPeerServer } = require("peer");

const PORT = process.env.PORT || 4000;
const VIEWER_PASSWORD = process.env.VIEWER_PASSWORD || "14032026";

const app = express();
const server = http.createServer(app);

app.use(express.json());

// --- PeerJS signaling server (handles handshakes only, not video) ---
const peerServer = ExpressPeerServer(server, {
  path: "/",
  allow_discovery: false,
});
app.use("/peerjs", peerServer);

// --- Password verification ---
app.post("/api/verify-password", (req, res) => {
  const { password } = req.body;
  if (password === VIEWER_PASSWORD) {
    res.json({ ok: true });
  } else {
    res.status(401).json({ ok: false, error: "Wrong password" });
  }
});

// --- Static pages ---
app.use(express.static(path.join(__dirname, "public")));

app.get("/camera", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "camera.html"))
);
app.get("/viewer", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "viewer.html"))
);

server.listen(PORT, () => {
  console.log(`CatCam running on port ${PORT}`);
  console.log(`  Camera phone : https://your-domain/camera?key=YOURSECRET`);
  console.log(`  Viewer       : https://your-domain/viewer?key=YOURSECRET`);
});
