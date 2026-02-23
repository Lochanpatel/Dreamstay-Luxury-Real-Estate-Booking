# Network Test Report

This report captures app behavior under multiple simulated network profiles against the local Vite server (`http://127.0.0.1:4173/`).

## How this was tested

1. Start the app:
   ```bash
   npm run dev -- --host 0.0.0.0 --port 4173
   ```
2. Run browser-based network emulation against `http://127.0.0.1:4173/`.
3. Verify the landing hero heading (`Discover India's Most`) appears for online profiles.

## Test matrix

| Profile | Result | Observation |
|---|---|---|
| WiFi (No throttling) | Pass | Landing hero text loaded in ~1183 ms |
| Fast 4G | Pass | Landing hero text loaded in ~902 ms |
| Slow 3G | Pass | Landing hero text loaded in ~2041 ms |
| Offline | Expected failure | Navigation failed immediately with `ERR_INTERNET_DISCONNECTED` |

## Raw run output

```text
WiFi (No throttling) | pass | Loaded landing hero text in 1183 ms
Fast 4G | pass | Loaded landing hero text in 902 ms
Slow 3G | pass | Loaded landing hero text in 2041 ms
Offline | expected-failure | Navigation failed after 7 ms: Page.goto: net::ERR_INTERNET_DISCONNECTED at http://127.0.0.1:4173/
```

## Conclusion

- The app remains functional under normal and throttled online conditions.
- Offline mode fails at navigation as expected for a client-rendered app served from a dev server without offline caching.
- If offline support is required, add a service worker and cache strategy (for app shell and critical assets).
