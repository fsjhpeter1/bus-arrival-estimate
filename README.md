# bus-arrival-estimate

Estimate bus arrival time from remaining distance, average speed, stops
remaining, dwell time, and a traffic factor — with the familiar Taiwan bus
app label （即將進站 / 約 N 分鐘）.

## Usage

```js
import { estimateArrival, arrivalLabel } from 'bus-arrival-estimate';
const r = estimateArrival({ distanceMeters: 5000, speedKmh: 30, stopsRemaining: 3 });
arrivalLabel(r); // '約 11 分鐘'
r.eta;           // Date
```

## Test

```bash
npm test
```

## License

MIT
