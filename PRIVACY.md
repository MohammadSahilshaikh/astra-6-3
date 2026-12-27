# Privacy Policy — Rolling Start

> **Draft notice:** This document is a technical draft prepared from the codebase behavior of Rolling Start (`rolling-start-main`). It is **not** formal legal advice. Before publishing this game publicly, replace the bracketed placeholders below (`[Operator / Publisher Name]`, `[Contact Email]`, `[Jurisdiction]`, etc.) and have the policy reviewed for compliance with laws applicable to your deployment (such as India's DPDP Act, GDPR, CCPA, or similar regulations).

**Effective Date:** `[Effective Date, e.g., 27 December 2026]`  
**Operator / Host:** `[Operator / Publisher Name]`  
**Contact:** `[Contact Email]`

---

## 1. Overview

Rolling Start is a browser-based 3D racing game designed to run client-side in your web browser without requiring an account or sign-in.

- **No account registration:** The game does not ask for your name, email address, phone number, password, or payment information.
- **No game backend or telemetry:** The game source code contains no analytics scripts, advertising SDKs, tracking pixels, or `document.cookie` usage, and does not send gameplay records or preferences to a remote game server.
- **Local-only storage:** Your settings, control bindings, race records, championship results, and ghost replays are stored locally in your browser.

---

## 2. Information Stored Locally on Your Device

To remember your preferences and scores between visits, the game uses browser storage mechanisms on your own device. This data is **not** uploaded by the game to any server.

### A. `localStorage`

| Category | Key Pattern(s) | What Is Stored |
| --- | --- | --- |
| Audio & Voice | `rollingstart.volume`, `rollingstart.music`, `rollingstart.musicLevel`, `rollingstart.announcer`, `rollingstart.*Level`, `rollingstart.restore.*` | Master, music, engine, effects, and voice volume levels, mute/restore levels, and announcer toggle. |
| Display & Gameplay | `rollingstart.camera`, `rollingstart.transmission`, `rollingstart.ghost`, `rollingstart.shake`, `rollingstart.speedUnit`, `rollingstart.lastSection.<course>` | Selected camera view, AT/MT transmission, ghost playback toggle, camera shake level, MPH/KM/H unit choice, and last selected section per course. |
| Records & Leaderboards | `rollingstart.initials`, `rollingstart.world.v1`, `rollingstart.<course>.<laps>laps.v1.<mode>[.mirror][.lap]` | Up to three-character leaderboard initials (which could be initials you choose), World Championship standings, best race/lap times, and local top-five leaderboard tables. |
| Keyboard Controls | `rollingstart.keyboard`, `rollingstart.keyboard.custom` | Selected keyboard preset (Arrows, WASD, or Custom) and custom key bindings. |
| Gamepad / Controller | `["rolling-start-pad-v1" / "rolling-start-pad-v2", ...]`, `*.preferences` | Controller button mappings, stick look preference, optional camera buttons, sensitivity, deadzone, and vibration setting. |
| Touch Controls | `rollingstart.touch` | Touch steering sensitivity level. |
| Racing Wheel | `rolling-start.wheel.active`, `rolling-start.wheel.<device>` | Selected wheel device identifier, axis/pedal calibration profile, response settings, and button assignments. |

> Note: Offline copies, `localhost`, and hosted URLs each use separate browser origins and therefore keep separate local saves. If browser storage is blocked or full (e.g., private browsing), saves may last only for the current session.

### B. `IndexedDB`

- **Database name:** `rollingstart.ghosts` (version `1`)
- **Purpose:** Stores ghost replay data for Time Attack and Section Practice runs locally in your browser.

---

## 3. Optional Browser & Hardware Permissions

Some features request optional browser APIs only when you interact with them:

1. **Gamepad API (`navigator.getGamepads`) & Vibration:** Used locally to detect connected controllers, read steering/button inputs, and trigger optional controller vibration when enabled.
2. **WebHID API (`navigator.hid`) — Experimental Racing Wheel Support:**
   - Requested **only** when you explicitly click to connect a supported wheel (single-axis OpenFFBoard, Logitech G920 `046d:c262`, or Logitech G923 Xbox `046d:c26e`) or run the optional **G PRO compatibility check** in a secure top-level desktop Chrome/Edge tab.
   - The compatibility check reads USB/HID report layouts locally (and may read `navigator.userAgent` to include browser information in the local diagnostic summary).
   - **No diagnostic data leaves your device automatically.** Copy and Download actions keep the JSON report local.
3. **Clipboard API (`navigator.clipboard.writeText`):** Used only when you click **Copy** inside the G PRO compatibility check to copy the JSON report to your clipboard.
4. **Local Asset Fetching (`fetch`):** Used to load bundled audio and voice files from the same origin where the game is served (unless embedded in the single-file offline build).

---

## 4. User-Initiated External Links & GitHub Reports

The game contains optional links that open in a new tab only when you click them:

- **G PRO compatibility check — GitHub issue draft:** If you click the button to open a GitHub draft, your browser opens `https://github.com/takJohn/rolling-start/issues/new` with the report summary pre-filled in the URL query string. **Nothing is sent to GitHub unless you click that button**, and the issue only becomes public if you choose to submit it on GitHub.
- **Credits / license links:** Links to external attribution pages (such as Freesound, Creative Commons, and GitHub contributor profiles) are governed by those websites' own privacy policies.

> Note for operators: If you publicly deploy this game using your own repository or issue tracker, update external links accordingly (while preserving all required MIT License and third-party attribution notices).

---

## 5. Server Logs & Hosting

- **On `localhost` (`127.0.0.1`):** The game runs entirely on your own machine; no data is transmitted over the internet by the game itself.
- **If hosted online later:** Your web hosting provider (e.g., GitHub Pages, Vercel, Netlify, or a VPS) may automatically collect standard technical access logs such as IP address, timestamp, browser user-agent, and requested URLs for security and operational purposes under that host's own privacy policy.

---

## 6. Children's Privacy

Because the game does not require registration or knowingly collect personal information from players, it is not designed to collect data from children. Please avoid entering personally identifiable information (such as your full name or phone number) in optional leaderboard initials or public GitHub issue drafts.

---

## 7. Your Controls & Deleting Your Data

You can remove all data stored by the game at any time:

- **Reset control bindings:** Open **Settings → Controls** and select **Reset defaults** on each tab, or click **Disable wheel** under **Controls → Wheel**.
- **Delete all local game data:** Clear site data / local storage / IndexedDB for this origin in your browser settings (for example, DevTools → **Application** → **Storage** → **Clear site data**).
- **Revoke WebHID access:** Disconnect your wheel or revoke USB/HID site permissions from your browser's address bar / site settings.

---

## 8. Security

All game state and records live inside your browser's origin storage. Do not share browser profiles if you wish to keep local records private. Experimental force feedback relies on WebHID and requires a secure context (`https://` or `localhost`).

---

## 9. Changes to This Policy

`[Operator / Publisher Name]` may update this Privacy Policy if the game's features, hosting setup, or legal requirements change. Updates will be reflected by changing the **Effective Date** at the top of this page.

---

## 10. Contact

For privacy questions or requests regarding a deployment hosted by `[Operator / Publisher Name]`, contact:

- **Name / Entity:** `[Operator / Publisher Name]`
- **Email:** `[Contact Email]`
- **Address / Jurisdiction (optional):** `[City, Country / Jurisdiction]`
