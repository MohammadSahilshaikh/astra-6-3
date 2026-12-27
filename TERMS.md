# Terms and Conditions — Rolling Start

> **Draft notice:** This document is a template prepared to match the technical behavior and existing licensing notices found in `rolling-start-main`. It is **not** formal legal advice. Before publishing this game publicly, replace the bracketed placeholders below (`[Operator / Publisher Name]`, `[Contact Email]`, `[Governing Law / Jurisdiction]`, etc.) and have these terms reviewed by a qualified legal advisor.

**Effective Date:** `[Effective Date, e.g., 27 December 2026]`  
**Operator / Host:** `[Operator / Publisher Name]`  
**Contact:** `[Contact Email]`

---

## 1. Acceptance of Terms

By accessing, downloading, or playing this deployment of **Rolling Start** (the "Game"), you agree to be bound by these Terms and Conditions ("Terms") and the accompanying [Privacy Policy](PRIVACY.md). If you do not agree with these Terms, please do not use or play the Game.

---

## 2. Software License, Ownership & Third-Party Notices

This repository contains code and media governed by **separate licenses and ownership notices**. Nothing in these Terms overrides or removes the existing license files or attributions included with the Game:

1. **Original Source Code (MIT License):** The original Rolling Start source code in this repository carries the **MIT License** (`LICENSE` / `game/LICENSE`) with the notice `Copyright © 2026 Tak-John Cheung`. You must preserve the original copyright and permission notices in all copies or substantial portions of the Software.
2. **Excluded Non-Code Assets:** As stated in `README.md` and `game/vite.config.ts`, the MIT License **excludes** music, artwork, sound effects, voice recordings, and branding (including assets embedded in `index.html`). Those assets remain subject to their respective rights and terms — do not redistribute, sell, or claim ownership over them without the necessary rights or permissions from the respective rights holders.
3. **Third-Party Code & Assets:**
   - **Three.js:** MIT License (`THREE-LICENSE.txt`, `Copyright © 2010-2024 three.js authors`).
   - **Vite module preload polyfill:** Bundled under its MIT License notice.
   - **Fort Cairn cannon sound effect:** `Cannon Shot` by `qubodup` on Freesound (`CC0 1.0`).
   - **Music, voice recordings, and contributor credits:** See **Settings → Credits** and `README.md` for full attributions (including Suno, ElevenLabs, `@creativedrewy`, and `XCH LONDON LIMITED`).
4. **Operator Additions:** Any separate modifications, documentation, or hosting services provided independently by `[Operator / Publisher Name]` are governed solely by `[Operator / Publisher Name]`'s applicable terms and do not grant rights over third-party code or excluded assets.

---

## 3. Fictional Content Disclaimer

All racing teams, cars, driver names, sponsors, circuits, and brand logos appearing inside the Game (such as REDLINE #42, POMZIK, VEKZIN, ALPYROX, and others) are fictional. No real-world sponsorship, affiliation, or endorsement is intended or implied.

---

## 4. Permitted Use

Subject to compliance with these Terms and all applicable licenses, you may:

- Play the Game for personal entertainment through a supported web browser.
- Inspect, fork, or modify the MIT-licensed source code, provided you retain all required copyright and permission notices.

---

## 5. Prohibited Conduct

When using this hosted version of the Game, you agree **not** to:

- Remove, obscure, or falsify any existing copyright notices, MIT license text, asset exclusions, or third-party attributions required by law or license.
- Redistribute or commercially exploit excluded media assets (music, artwork, sound effects, voice recordings, or branding) without authorization from their respective rights holders.
- Attempt to disrupt, attack, overload, or exploit the hosting server or infrastructure serving the Game.
- Use the Game for any unlawful purpose or violate applicable local, national, or international laws.

---

## 6. Hardware & Experimental Force Feedback Safety Warning

> **IMPORTANT — READ BEFORE USING A RACING WHEEL:**

- Force feedback via **WebHID** is **experimental**, **disabled by default**, and **unverified on physical hardware**.
- Supported targets are limited to single-axis OpenFFBoard and specific Logitech USB modes (G920 `046d:c262` and G923 Xbox `046d:c26e`). Logitech G PRO, RS50, G29, G923 PlayStation, and TRUEFORCE are unsupported.
- Running the G PRO compatibility check reads USB report layouts and **cannot** establish safe force feedback operation.
- Before testing force feedback, you are solely responsible for securing your wheel base, setting a conservative hardware torque limit, closing other driving software, keeping the wheel clear of bystanders, and keeping a hardware emergency stop within immediate reach.
- **You use WebHID, controller vibration, and force feedback features entirely at your own risk.** Neither the original author(s), contributors, nor `[Operator / Publisher Name]` accept liability for physical injury, property damage, or hardware failure caused by connected devices or force feedback commands.

---

## 7. Health & Accessibility Notice (Visuals & Audio)

The Game features fast-moving 3D graphics, flashing lights (such as shift lights, floodlights, muzzle flashes, and neon city scenes), camera shake, and loud audio effects.

- If you experience dizziness, eye strain, nausea, discomfort, or have a history of photosensitive seizures, stop playing immediately and consult a medical professional.
- You can reduce visual motion via **Settings → Camera shake** (or your device's **Reduce Motion** preference) and adjust or mute audio channels in **Settings → Audio & display** (or press **M** to mute all audio).

---

## 8. Local Records & No Guarantee of Persistence

Leaderboards, lap times, championship progress, control bindings, and ghost replays are stored solely in your browser's local storage (`localStorage` and `IndexedDB`). `[Operator / Publisher Name]` does not back up, sync, moderate, or guarantee the availability or permanence of local saves. Records may be lost if you clear browser data, switch browsers/devices, play in private mode, or change hosting URLs.

---

## 9. Third-Party Links

The Game may link to third-party websites (such as GitHub, Freesound, and Creative Commons). Those sites operate independently and are governed by their own terms and privacy policies. `[Operator / Publisher Name]` is not responsible for the content, availability, or practices of external sites.

---

## 10. Disclaimer of Warranties

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE GAME IS PROVIDED **"AS IS"** AND **"AS AVAILABLE"**, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, NON-INFRINGEMENT, UNINTERRUPTED AVAILABILITY, OR ERROR-FREE OPERATION.

---

## 11. Limitation of Liability

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL `[Operator / Publisher Name]`, THE ORIGINAL AUTHORS, COPYRIGHT HOLDERS, OR CONTRIBUTORS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR ANY LOSS OF DATA, PROFITS, GOODWILL, OR HARDWARE DAMAGE, ARISING OUT OF OR RELATED TO YOUR ACCESS TO, USE OF, OR INABILITY TO USE THE GAME — WHETHER BASED IN CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY, OR OTHERWISE — EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

*(Note: Nothing in these Terms excludes or limits liability that cannot legally be excluded or limited under applicable law.)*

---

## 12. Changes to the Game and Terms

`[Operator / Publisher Name]` reserves the right to modify, suspend, or discontinue any part of this hosted deployment, or update these Terms at any time. Continued use of the Game after updated Terms are posted constitutes acceptance of the revised Terms.

---

## 13. Governing Law & Disputes

These Terms are governed by the laws of `[Governing Law / Jurisdiction, e.g., India]`, without regard to conflict-of-law principles. Any disputes arising from this hosted deployment shall be subject to the exclusive jurisdiction of the courts located in `[City / State / Country]`.

*(If any copyright ownership dispute arises regarding the underlying repository or assets, it should be pursued through the appropriate legal channel — such as a formal copyright notice / DMCA process with the hosting platform.)*

---

## 14. Severability

If any provision of these Terms is held to be invalid, illegal, or unenforceable, the remaining provisions shall continue in full force and effect.

---

## 15. Contact Information

For questions about this hosted deployment or these Terms, contact:

- **Name / Entity:** `[Operator / Publisher Name]`
- **Email:** `[Contact Email]`
- **Address / Jurisdiction (optional):** `[City, Country / Jurisdiction]`
