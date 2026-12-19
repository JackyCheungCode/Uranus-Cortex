# Yoo Configurator — UI Engineering Guide

## Design system
- Use Astryx (@astryxdesign/core) as the default UI component system.
- Use Astryx components for application chrome, cards, buttons, typography, forms, dialogs, navigation, and feedback.
- Theme Astryx components through the Theme provider. Customize tokens for Yoo branding instead of creating a parallel UI system.
- Use the installed Astryx CLI for component API documentation and templates:
  - npm run astryx -- component --list
  - npm run astryx -- component Button
  - npm run astryx -- doctor --built .
- Astryx is currently beta; pin package versions and verify component APIs against the installed CLI before adding components.

## 3D architecture
- Three.js and React Three Fiber own all 3D rendering, scene graph, materials, geometry, camera, lighting, and orbit interactions.
- Keep 3D scene components separate from Astryx UI components.
- Astryx controls update configurator state; the 3D scene renders the corresponding model, material, and geometry.
- Never use Astryx to render or approximate 3D geometry.

## Product rules
- A customer selects a wheel product in the product library, then enters this configurator.
- The configurator allows switching to other wheel models without returning to the product library.
- Vehicle selection and fitment validation are part of the configurator flow.
- Never represent demo geometry or placeholder vehicle data as production-certified engineering data.
