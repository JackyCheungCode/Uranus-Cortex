# Uranus-Cortex

Yoo Forged Wheels 3D configurator, deployed on Cloudflare Workers.

## Current release

- Premium dark studio interface with responsive desktop and mobile layouts.
- In-configurator wheel model switching: Split Five, Aero Six, Mesh Ten and Track Five.
- Procedural Three.js wheel preview with drag rotation, zoom, front / three-quarter / side views and auto-rotation.
- BMW vehicle selection, staggered front/rear dimensions, offset and concavity controls.
- Finish colors, surface treatment, center-cap and hardware selections.
- Configuration summary and copy-to-clipboard quote brief.

## Deployment

- Cloudflare Worker: `uranus-cortex`
- Production URL: https://uranus-cortex.xg-y-52f.workers.dev
- Entry point: `worker.js`
- Runtime: Cloudflare Workers, standard usage model.

## Prototype limitations

The current wheel designs are procedural preview geometry, not production CAD or approved Yoo product assets. Vehicle fitment values are user-editable draft inputs and are not engineering-validated. The quote panel currently supports copying a configuration brief; it does not yet submit or persist a quote. Replace the preview geometry with approved GLB assets and connect verified fitment rules and a quote backend before production sales use.

Three.js is loaded from jsDelivr at runtime; Google Fonts are loaded from Google Fonts.
