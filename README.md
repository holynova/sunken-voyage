# Battle for the Sunken Treasure · 3D Route Atlas

[中文说明](./README.zh-CN.md) · **Version `v1.2.0`** · **[Live Demo ↗](https://tools.xiaosang.cc/sunken-voyage/)** · [GitHub](https://github.com/holynova/sunken-voyage)

An interactive Three.js 3D spatial study of Shanghai Disneyland's *Pirates of the Caribbean: Battle for the Sunken Treasure*. Inspect all 12 acts from 3D Orbit, Top-Down Plan, or First-Person Boat POV, compare each bend against timestamped 4K ride-through footage, or import the bundled `Sunken-Voyage.glb` directly into Blender.

[Download the native Blender model](blender/Voyage.blend) · [Explore the 14 rendered views](blender/renders)

Open Blender in the site header to browse the scenes. The file contains 27 collections and 14 static camera views. The alignment is estimated from public references.

![Sunken Voyage 3D Route Atlas](./assets/screenshot.png)

## What It Shows

- **Three Camera Modes**: Free 3D orbit, orthographic top-down floor plan, and first-person boat POV riding along the closed flume spline.
- **12 Timestamped Acts**: Fortress Dock, Barbossa's Waterfront, Skeleton Cavern, Helm Illusion, Plunge to the Deep, Shipwreck Graveyard, Sunken Treasure, Davy Jones's Cabin, Galleon Crossfire, Gun Deck Duel, Reverse Flume Drop, and Shoreline Finale—each linked to 4K ride video timestamps.
- **Layer & Playback Controls**: Toggle scenery meshes and act pins, scrub across the 120-second overview or 210-second boat ride at `0.5×–4×` speed, switch Chinese/English UI, and export a 1080px PNG share card with QR code.
- **Blender-Ready GLB**: Includes [`Sunken-Voyage.glb`](./Sunken-Voyage.glb) with static scene groups ready for glTF 2.0 import.

## Sources & Spatial Boundaries

Reconstructed from public references including the preliminary plan thumbnail (~0:50) in the official behind-the-scenes featurette, Disney Photoblography scene photos, Dark Ride Database notes, and 4K POV footage.

| Aspect | Basis & Limits |
| --- | --- |
| Act sequence | Cross-checked across POV footage and photography; 12 acts are this study's grouping. |
| Plan geometry | Visually fitted closed spline from the preliminary schematic; not to engineering scale. |
| Elevation | Dive/breach are represented as visual transitions; the station dip, pre-drop lift, reverse drop and return lift use estimated heights. |
| Boat motion | Gold ribbon traces boat centerline with interpolated yaw; actual dual-rail dispatch is not simulated. |

## Run Locally

```bash
pnpm install
pnpm run dev
pnpm run build
```

## Scan to Explore

<img src="./assets/qr.png" width="160" alt="QR code for https://tools.xiaosang.cc/sunken-voyage/" />

Direct link: https://tools.xiaosang.cc/sunken-voyage/

## License

[MIT](./LICENSE)
