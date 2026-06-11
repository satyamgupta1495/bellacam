# 🐾 Bellacam

Watch your cat from anywhere. A spare Android phone becomes the camera; you watch from any browser. Video streams **directly phone-to-phone via WebRTC (PeerJS)** — your server only does the introduction, so it uses almost no bandwidth. You can also turn the camera phone's **flashlight on/off remotely**.

## Setup (on your server)

```bash
npm install
npm start          # runs on port 3000 (or PORT=8080 npm start)
```

Put it behind your existing HTTPS (nginx/Caddy/Cloudflare). **HTTPS is required** — browsers refuse camera access over plain HTTP.

If you use **nginx**, make sure WebSockets are forwarded (PeerJS needs them):

```nginx
location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
}
```

To keep it running permanently: `npm i -g pm2 && pm2 start server.js --name bellacam`

## Usage

1. **Spare Android phone** (use Chrome): open
   `https://your-domain/camera?key=YOURSECRET`
   → tap **Start camera** → allow camera/mic → point it at the cat.
   Keep the phone plugged in; the page keeps the screen awake.

2. **Your phone/laptop**: open
   `https://your-domain/viewer?key=YOURSECRET`
   → tap **Watch the cat**. Use the 🔦 button to toggle the flashlight,
   and the sound button to unmute audio.

The `key` is your password — use the **same secret on both URLs** and don't share it. Without the right key, a visitor can't find your camera.

## Notes & troubleshooting

- **Flashlight** works on Android + Chrome with the rear camera. iPhones don't allow web pages to control the torch.
- **"Camera is offline"** on the viewer → the camera page isn't open or hasn't been started on the spare phone.
- If video won't connect across some mobile networks (strict NATs), you may need a TURN server — but try without first; most home Wi-Fi + mobile data combos work fine.
- Battery tip: lower the phone's screen brightness to minimum; the page keeps it awake regardless.
