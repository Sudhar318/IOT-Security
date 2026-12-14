# IOT-Security

IOT-Security is a small, browser-based educational simulator for exploring two IoT security topics: the resource constraints of connected devices and the apparent cost of lightweight encryption choices. It includes a simple local login/register flow and a dashboard with two interactive modules.

> This is a learning demo, not a security product or benchmark. Do not enter real credentials, sensitive sensor data, or other secrets.

## Live Demo

[Live Demo](https://sudhar318.github.io/IOT-Security/)

If the project is deployed somewhere else, update the URL above to the deployed site.

## Features and Security Concepts

- **Local login/register flow:** stores one demo username and password in browser `localStorage`, then uses a local flag to keep the dashboard visible between reloads. This illustrates a basic UI flow only; it is not authentication. Credentials are stored in plaintext and can be inspected or changed by anyone with access to the browser profile.
- **IoT device constraints simulation:** accepts sample sensor text and displays randomized memory, power, and transmission-time values. The outputs are illustrative values, not measurements of the device, input, or a real transmission.
- **Lightweight encryption comparison UI:** offers ChaCha20 and Ascon as selectable labels and displays estimated execution, memory, and power figures. The current implementation does **not** implement either algorithm: it Base64-encodes the input with a short text prefix. Base64 is reversible encoding, not encryption, and the displayed resource estimates are fixed or browser-timing-based demo values.
- **Dashboard navigation:** switches between the constraints and encryption demonstration modules.

These modules are intended to prompt discussion about constrained-device tradeoffs, trustworthy measurement, and the difference between encoding, authentication, and cryptographic protection. Use a vetted cryptographic library and a secure server-side authentication design for any real application.

## Tech Stack

- HTML5 for the page and controls
- CSS3 for layout and styling
- Vanilla JavaScript for interactions and simulation logic
- Browser APIs: `localStorage`, `performance.now()`, and `btoa()`

There is no build step or external runtime dependency.

## Local Setup

1. Clone the repository:

   ```sh
   git clone https://github.com/Sudhar318/IOT-Security.git
   cd IOT-Security
   ```

2. Open `index.html` directly in a modern browser, or serve the folder locally. For example, with Python installed:

   ```sh
   python -m http.server 8000
   ```

   Then visit <http://localhost:8000>.

3. Register a demo account in the page and log in to open the simulator. The demo account is stored in that browser's local storage; clearing site data removes it.

## Project Files

- `index.html` — login and simulator markup
- `styles.css` — page styling
- `script.js` — demo authentication, module navigation, and simulations