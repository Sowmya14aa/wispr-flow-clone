# Voice-to-Text Desktop App (Wispr Flow Clone) 🎙️

A high-performance, cross-platform desktop application that provides real-time speech-to-text transcription using **Tauri** and **Deepgram**.

Built as a submission for the **SubSpace Internship Assignment**, demonstrating the ability to integrate native hardware access (microphone) with cloud-based AI in a lightweight desktop environment.

<img width="997" height="776" alt="image" src="https://github.com/user-attachments/assets/3f43f2c2-e454-4e82-bed2-aa0d072edfb5" />

---

## 🚀 Core Features
This application implements all required functional specifications:

- **🎙️ Push-to-Talk & Audio Capture:** Handles system permissions to capture high-quality audio streams via the `navigator.mediaDevices` API.
- **⚡ Real-Time Transcription:** Streams audio chunks directly to Deepgram's Nova-2 model via WebSockets for immediate, low-latency results.
- **📝 Display & Insert Text:** Transcribed text appears instantly in the UI. A dedicated **"Copy to Clipboard"** feature allows users to insert text into any external application (Slack, VS Code, Docs).
- **🎛️ Recording Controls:** Intuitive Start/Stop buttons with visual state management (buttons disable/enable to prevent errors).
- **🛡️ Error Handling:** Gracefully manages network failures, API errors, and microphone permission denials with user-friendly alerts.
- **Native Performance:** Built with **Rust & Tauri v2**, ensuring a tiny memory footprint (<20MB RAM idle) compared to Electron apps.

---

## 🛠️ Tech Stack
- **Core Framework:** Tauri 2.0 (Rust + Node.js)
- **Frontend:** Vanilla JavaScript (ES6+) + HTML5 + CSS3
- **AI Engine:** Deepgram API (WebSocket Interface)
- **Build Tool:** Vite

---

## 📂 Project Structure
Here is the overview of the project's file organization:

```text
voice-text-app/
├── src-tauri/               # Backend (Rust)
│   ├── src/                 # Rust source code
│   ├── Cargo.toml           # Rust dependencies
│   ├── build.rs             # Build scripts
│   └── tauri.conf.json      # Tauri configuration
│
├── src/                     # Frontend (UI & Logic)
│   ├── assets/              # Images/Icons
│   ├── main.js              # Core Logic (Audio, WebSocket, UI Events)
│   └── styles.css           # Application Styling
│
├── index.html               # Main entry point (UI Structure)
├── package.json             # NPM dependencies & scripts
└── README.md                # Project documentation

🔄 Implementation Workflow
The development process followed a structured approach to ensure stability and performance:
Setup Tauri Project: Initialized a lightweight Tauri app using Vanilla JS to minimize bundle size and dependencies.
Implement Audio Capture: Built a robust audio handler using the MediaRecorder API to capture binary audio data from the user's microphone.
Integrate Deepgram: Established a secure WebSocket connection (wss://) to Deepgram, configuring the stream for the nova-2 model with smart_format.
Build UI & Controls: Designed a clean, distraction-free interface with visual feedback for connection states (Connecting, Listening, Error).
Test & Document: Verified core workflows on Windows, ensuring permission prompts function correctly and transcription is accurate.

⚙️ Prerequisites & Requirements
To build and run this application locally, ensure you have the following installed:
Node.js & npm (v16 or newer)
Download: nodejs.org
Rust & Cargo
Install via rustup.rs
C++ Build Tools (Required for Tauri on Windows)
Install Visual Studio Build Tools 2022 and select "Desktop development with C++".


⚡ Installation & Setup Guide
1. Clone the Repository
Bash
[git clone [https://github.com/YOUR_GITHUB_USERNAME/voice-text-app.git](https://github.com/YOUR_GITHUB_USERNAME/voice-text-app.git)]
cd voice-text-app
2. Install Dependencies
Bash
[npm install]
3. Configure API Key
The application requires a Deepgram API Key.
Open src/main.js.
Locate line 15: const apiKey = 'YOUR_KEY_HERE';
Replace it with your valid Deepgram API Key.
4. Run in Development Mode
This will compile the Rust backend and launch the application window.
Bash
npm run tauri dev



💡 Architectural Decisions
Why Vanilla JavaScript?
For this implementation, I deliberately chose Vanilla JavaScript over frameworks like React or Vue. This decision was driven by three factors aligning with the assignment's goals:
Performance: Direct DOM manipulation eliminates the overhead of a Virtual DOM, ensuring the UI remains snappy even when processing high-frequency WebSocket messages (30+ chunks/second).
Minimal Bundle Size: By avoiding heavy frontend libraries, the final application binary remains extremely small and lightweight.
Simplicity: The application state (Recording vs. Idle) is straightforward. A complex state management library (like Redux) would have introduced unnecessary complexity ("bloat") for a single-view prototype.
Direct WebSocket Connection
I implemented a direct connection from the client (main.js) to Deepgram.
Reasoning: To achieve the lowest possible latency for the user ("Real-Time").
Trade-off: In a production V2, I would proxy this connection through a Rust backend to hide the API key for better security. For this MVP, speed of development and execution was prioritized.

⚠️ Known Limitations
API Key Exposure: The API key is currently stored in the frontend source code. This is acceptable for a prototype/assessment but would be secured in a backend environment for production.
Platform Testing: The application has been built and tested on Windows. While Tauri is cross-platform by design, specific permission handling for macOS/Linux has not been manually verified on physical hardware.

📦 Dependencies (package.json)
@tauri-apps/api: Core Tauri API for frontend communication.
@tauri-apps/cli: Command line interface for building the app.
vite: Fast build tool and development server.

