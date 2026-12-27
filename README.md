# Astra 6.3 — Carry Bhaiya Racing

Modified fork of **Rolling Start** (`v1.0.16`, MIT-licensed code originally created by **Tak-John Cheung**, produced by **XCH LONDON LIMITED**).

## What's Changed in This Fork
- **Title & branding**: Title screen logo displays **CARRY BHAIYA — GAME START HO RAHA HAI** and start button displays **Carry Bhaiya Game Start Kariye**.
- **Cars & billboards**: Player car (`#42`) displays **CARRY JII** on the rear bumper. Rival cars display Bigg Boss 20 contestant names (excluding Qazi and Yung). Trackside billboards display **CARRY**.
- **Speed ratio**: Player top speed is slightly faster than AI rivals in a `160` vs `158` ratio (`319`/`329 km/h` vs `315`/`325 km/h`).
- **UI text**: Player-facing UI text translated to Roman English (Hinglish).
- **Procedural Web Audio music & clean assets**: All non-MIT music tracks, ElevenLabs voice clips, screenshots, and embedded photographs from the original repository are excluded from this fork. Music and finish stingers are generated procedurally in real time with the Web Audio API (`game/src/synthMusic.ts`), and Harbour City billboards use procedural canvas artwork. Fort Cairn cannon sound (`game/src/gatehouse.mp3`) is retained under CC0 1.0 (`Cannon Shot` by qubodup).

## Local Development
```bash
cd game
npm ci
npm run dev
```

## Build
```bash
cd game
npm ci
npm run build
```

## Licensing & Legal
- Original code: **MIT License** — see [LICENSE](LICENSE) and [game/LICENSE](game/LICENSE).
- Three.js: see [THREE-LICENSE.txt](THREE-LICENSE.txt).
- Privacy Policy & Terms: [PRIVACY.md](PRIVACY.md), [TERMS.md](TERMS.md).
- Credits inside the game preserve original attribution for Tak-John Cheung, XCH LONDON LIMITED, Three.js, `@creativedrewy`, and `qubodup` (CC0 1.0).
