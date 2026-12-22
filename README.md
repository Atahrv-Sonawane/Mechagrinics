# MechAgrinics

A React and TypeScript dashboard for a sapling planter. [Open the simulator](https://mechagrinics.vercel.app) to explore an operator workflow without connecting machinery.

**Use dummy details only.** The login flow accepts nonempty inputs and stores a demo user locally. The default service simulates device telemetry. No hardware or production authentication is required.

## Run and verify

Use Node 24 at the repository root.

```sh
npm ci
npm run build
node --test tests/planting.mjs
npm run dev
```

Open the Vite URL. Sign in with fictitious details, choose a planting distance and start a job. Watch the counter, pause, then resume. The simulator increments every two seconds while running and can generate random faults. The timer test fixes randomness and checks a rapid restart followed by an emergency stop.

## Where to look

- [Dashboard](src/app/components/Dashboard.tsx) sends commands and subscribes to status updates.
- [ESP32 service](src/app/services/esp32Service.ts) separates mock state from device HTTP calls.
- [App context](src/app/contexts/AppContext.tsx) manages local user state, preferences and job history.

The simulated count depends on elapsed time. It cannot measure field throughput or validate safety controls. Hardware use needs separate validation of connectivity, fault reporting and physical interlocks. Keep the simulator enabled for demos.

[Attributions](ATTRIBUTIONS.md) · [MIT license text](LICENSE/main.tsx)
