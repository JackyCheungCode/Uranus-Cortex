# Yoo — Forged Wheel Configurator

A React-based 3D forged-wheel configurator deployed on Cloudflare Workers.

## UI and 3D architecture

- **Astryx** (`@astryxdesign/core`) is the UI component foundation for controls, cards, typography, forms, navigation, and feedback.
- **Three.js + React Three Fiber** own the 3D scene, wheel geometry, materials, camera, lighting, and interactive viewing.
- Astryx and the 3D renderer are intentionally separate. UI controls update configuration state; the 3D scene reflects those values.

## Product flow

1. Select a wheel product in the product library.
2. Enter the configurator with that product's model.
3. Select a BMW vehicle and validate fitment.
4. Personalize the wheel.
5. Review the configuration.
6. Request a quote.

Customers can switch to another wheel model from inside the configurator.

## Development

Requirements: Node.js 22+ and npm.

```bash
npm install
npm run dev
npm run build
```

Astryx component references:

```bash
npm run astryx -- component --list
npm run astryx -- component Button
npm run astryx -- doctor --built .
```

## Current implementation status

The repository now contains the Astryx + React Three Fiber application foundation and an initial UI/3D integration sample. The wheel meshes and finish/size choices in this scaffold are demonstration data only. They are not Yoo production wheel assets or certified fitment data.

Astryx is currently in beta. Its package versions are pinned to 0.7.22; verify component APIs with the local Astryx CLI before extending the interface.
