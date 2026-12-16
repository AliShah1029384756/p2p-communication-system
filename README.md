# P2P Communication System

> **Browser preview:** [WebRTC peer-connection preview](https://alishah1029384756.github.io/AliShah1029384756/demos/#p2p) — standalone sample-data preview; not connected to the original backend.


A LAN-focused peer-to-peer communication and file-sharing application built with React, Node.js, Express, and PeerJS. The project demonstrates practical peer discovery, signaling, direct data transfer, and an optional Electron entry point.

## Overview

The system uses a small Express + PeerJS signaling server to help peers establish connections. After discovery, communication and file-transfer workflows can occur directly between connected peers.

> **Scope:** This project is designed primarily as a networking/coursework demonstration for trusted local networks. It is not presented as a production-secure messaging platform.

## Key Features

- Real-time peer communication over a LAN
- Peer-to-peer file-sharing workflow
- PeerJS signaling server for connection setup
- React-based frontend
- Optional Electron desktop entry point
- Server health endpoint for basic availability checks

## Architecture

```text
┌─────────────────────┐
│   React Frontend    │
│    Port 3000        │
└──────────┬──────────┘
           │ signaling / peer setup
           ▼
┌─────────────────────┐
│ Express + PeerJS    │
│ Signaling Server    │
│    Port 3001        │
└──────────┬──────────┘
           │ peer discovery
           ▼
   ┌───────┴────────┐
   │                │
┌──▼───┐         ┌──▼───┐
│Peer A│◄───────►│Peer B│
└──────┘  P2P    └──────┘
   direct communication/data transfer
```

## Tech Stack

- **Frontend:** React 18, styled-components, react-icons
- **P2P:** PeerJS
- **Backend:** Node.js, Express, ExpressPeerServer, CORS
- **Desktop:** Electron (optional)
- **Development:** npm, concurrently

## Project Structure

```text
P2P Communication System/
├── src/                 # React frontend source
├── public/              # Static frontend assets
├── server.js            # Express + PeerJS signaling server
├── main.js              # Optional Electron entry point
├── package.json
└── package-lock.json
```

## Prerequisites

- Node.js 18+
- npm 9+
- Two or more devices/peers on the same LAN for real peer-to-peer testing

## Installation

```bash
npm install
```

## Run Locally

### Recommended: frontend + signaling server

```bash
npm run dev
```

This starts the React development server and the signaling server together.

### Frontend only

```bash
npm start
```

### Signaling server only

```bash
npm run start-server
```

### Production-style build

```bash
npm run build
npm run deploy
```

## Endpoints

| Service | Default address |
|---|---|
| React frontend | `http://localhost:3000` |
| Signaling server | `http://localhost:3001` |
| PeerJS endpoint | `http://localhost:3001/peerjs/myapp` |
| Health check | `http://localhost:3001/health` |

The signaling server can expose available LAN IPv4 addresses at startup to help identify the address other peers should use.

## Testing Across a LAN

1. Start the application on the host machine with `npm run dev`.
2. Make sure the host and peer devices are connected to the same local network.
3. Allow the Node.js server through the local firewall if required.
4. Open the frontend using the host machine's LAN address rather than `localhost` on another device.
5. Connect peers and test messaging/file-sharing workflows.

## File-Sharing Workflow

At a high level:

1. A peer discovers/connects to another peer through the signaling workflow.
2. Connected peers exchange available file metadata.
3. A peer requests a selected file from another peer.
4. The requested data is transferred through the peer connection and saved locally.

## Security & Limitations

This project is intentionally scoped as a LAN/coursework networking project.

- Peer identity verification is minimal.
- Authentication is not implemented as a production identity system.
- It should not be exposed directly to an untrusted public network.
- Firewall and browser/network permissions may affect LAN connectivity.
- End-to-end encryption and resumable transfer are future improvements rather than claims of the current implementation.

## Future Improvements

- Peer authentication and stronger identity verification
- End-to-end encryption for application payloads
- Transfer progress indicators
- Chunked/resumable file transfers
- Better connection/reconnection handling
- Production deployment configuration

## Available Scripts

- `npm start` — start the React development server.
- `npm run start-server` — start the Express + PeerJS signaling server.
- `npm run dev` — start frontend and backend together.
- `npm run build` — create the frontend production build.
- `npm test` — run the React test suite.
- `npm run deploy` — build the frontend and start the server.

## License

This repository is currently intended for portfolio and coursework use. Add an explicit open-source license if the project is later distributed for reuse.

## Author

**Syed Muhammad Ali Naqvi**

- GitHub: https://github.com/AliShah1029384756
- LinkedIn: https://linkedin.com/in/ali-naqvi-1a9576331
